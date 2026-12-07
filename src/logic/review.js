// Helpers for the results screen.

// Scams the player did not report (the ones they "fell for").
export function getMissedScams(emails, reports) {
  return emails.filter((email) => email.isScam && reports[email.id] === undefined);
}

// Genuine emails the player reported by mistake.
export function getWronglyReported(emails, reports) {
  return emails.filter((email) => !email.isScam && reports[email.id] !== undefined);
}