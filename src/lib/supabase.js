import { createClient } from "@supabase/supabase-js";

// These come from .env.local (on your computer) and from Vercel's environment
// variables (on the live site). The publishable key is designed to be public;
// what it can reach is limited by the database's Row Level Security rules.
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

// If the settings are missing, the app still works for guests.
export const supabase = url && key ? createClient(url, key) : null;
export const onlineAvailable = supabase !== null;