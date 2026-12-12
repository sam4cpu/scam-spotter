import { supabase } from "./supabase";

function client() {
  if (!supabase) throw new Error("Organisation features aren’t set up on this version.");
  return supabase;
}

// ---------------------------------------------------------------- players

// Checks an organisation code and returns the player's id and the organisation's name.
export async function joinOrganisation(code, name) {
  const { data, error } = await client().rpc("join_organisation", {
    p_code: code,
    p_name: name,
  });

  if (error) {
    if (error.message.includes("invalid_code")) {
      throw new Error("That organisation code wasn’t recognised. Check it and try again.");
    }
    if (error.message.includes("invalid_name")) {
      throw new Error("Please enter your name or ID (up to 60 characters).");
    }
    throw new Error("Something went wrong. Please try again.");
  }

  const row = Array.isArray(data) ? data[0] : data;
  return { id: row.player_id, organisationName: row.organisation_name };
}

// Saves one finished level for a player who joined with an organisation code.
export async function saveResult(playerId, levelId, score, maxScore) {
  const { error } = await client().rpc("save_result", {
    p_player: playerId,
    p_level: levelId,
    p_score: score,
    p_max: maxScore,
  });
  if (error) throw new Error("Couldn’t save the result.");
}

// ----------------------------------------------------------------- admins

// Returns { id, name } for the signed-in admin's organisation, or null if nobody is signed in.
export async function getAdminOrganisation() {
  const c = client();
  const { data: sessionData } = await c.auth.getSession();
  if (!sessionData.session) return null;

  const { data, error } = await c
    .from("admins")
    .select("organisation_id, organisations(name)")
    .maybeSingle();

  if (error || !data) {
    await c.auth.signOut();
    throw new Error("This account isn’t set up as an admin.");
  }
  return { id: data.organisation_id, name: data.organisations.name };
}

export async function signInAdmin(email, password) {
  const { error } = await client().auth.signInWithPassword({ email, password });
  if (error) throw new Error("Email or password not recognised.");
  return getAdminOrganisation();
}

export async function signOutAdmin() {
  await client().auth.signOut();
}

// Every player in the admin's organisation, with their saved results.
// Row Level Security makes sure an admin only ever receives their own organisation's rows.
export async function loadPlayers() {
  const { data, error } = await client()
    .from("players")
    .select("id, name, results(level_id, score, max_score, created_at)")
    .order("name");
  if (error) throw new Error("Couldn’t load the results. Please try again.");
  return data;
}