// All scoring rules live here, so they are easy to find, test and change.
export const POINTS = {
  correctReport: 100, // reported a scam
  correctReason: 25, // bonus for choosing the right reason
  wrongReport: -25, // reported a genuine email
  missedScam: -50, // left a scam unreported
};

// Generic placeholder bands, based on the share of the maximum score.
// Checked from the top down, so keep them in order from highest to lowest.
export const SCORE_BANDS = [
  { min: 0.8, message: "Excellent. You spotted nearly everything." },
  { min: 0.4, message: "Getting sharp. A few slipped through." },
  { min: -Infinity, message: "Good start. Check the explanations below to see what to look for." },
];

// Points and a short description for one email.
// reason is the reason the player chose, or undefined if they didn't report it.
export function scoreEmail(email, reason) {
  const reported = reason !== undefined;

  if (email.isScam && reported) {
    if (reason === email.correctReason) {
      return {
        points: POINTS.correctReport + POINTS.correctReason,
        outcome: "Scam reported with the correct reason",
      };
    }
    return { points: POINTS.correctReport, outcome: "Scam reported, but with a different reason" };
  }
  if (email.isScam) return { points: POINTS.missedScam, outcome: "Scam missed" };
  if (reported) return { points: POINTS.wrongReport, outcome: "Genuine email reported by mistake" };
  return { points: 0, outcome: "Genuine email left alone" };
}

// reports: { [emailId]: reasonString }
// emails: the level's email list from the JSON file
export function calculateScore(reports, emails) {
  return emails.reduce((total, email) => total + scoreEmail(email, reports[email.id]).points, 0);
}

// The best possible score: every scam reported with the correct reason.
export function getMaxScore(emails) {
  const scams = emails.filter((email) => email.isScam).length;
  return scams * (POINTS.correctReport + POINTS.correctReason);
}

export function getScoreMessage(score, maxScore) {
  const share = maxScore > 0 ? score / maxScore : 0;
  return SCORE_BANDS.find((band) => share >= band.min).message;
}