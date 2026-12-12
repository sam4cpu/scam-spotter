import { getScoreMessage } from "./scoring";

// Turns one player's saved results into what the admin screen and print view need.
// If a level has been played more than once, the latest attempt is the one shown.
// (To show the best attempt instead, sort by score in place of the date.)
export function summarisePlayer(player, levels) {
  const results = player.results || [];

  const perLevel = levels.map((level) => {
    const attempts = results
      .filter((r) => r.level_id === level.id)
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    if (attempts.length === 0) {
      return { levelId: level.id, title: level.title, difficulty: level.difficulty, played: false, attempts: 0 };
    }
    const latest = attempts[0];
    return {
      levelId: level.id,
      title: level.title,
      difficulty: level.difficulty,
      played: true,
      score: latest.score,
      max: latest.max_score,
      date: latest.created_at,
      attempts: attempts.length,
    };
  });

  const played = perLevel.filter((l) => l.played);
  const total = played.reduce((sum, l) => sum + l.score, 0);
  const maxTotal = played.reduce((sum, l) => sum + l.max, 0);

  return {
    id: player.id,
    name: player.name,
    levels: perLevel,
    playedCount: played.length,
    total,
    maxTotal,
    message: played.length > 0 ? getScoreMessage(total, maxTotal) : "No levels played yet.",
  };
}