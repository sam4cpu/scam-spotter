import level1 from "./level1.json";
import level2 from "./level2.json";
import level3 from "./level3.json";

// One entry per level. Change the titles, tips and times here.
// duration is in seconds (set it to 10 while testing the timer).
export const LEVELS = [
  {
    id: 1,
    title: "Level 1",
    difficulty: "Easy",
    duration: 240,
    tips: [
      "Check the sender's address, not just the name.",
      "Hover over links to see where they really go.",
      "Be wary of anything asking you to act quickly.",
    ],
    emails: level1,
  },
  {
    id: 2,
    title: "Level 2",
    difficulty: "Medium",
    duration: 240,
    tips: [
      "Scammers copy real organisations, so look for small differences.",
      "Be careful with refunds, payments and requests for money.",
      "A message from a friend can come from a hacked account.",
    ],
    emails: level2,
  },
  {
    id: 3,
    title: "Level 3",
    difficulty: "Hard",
    duration: 240,
    tips: [
      "The best scams have very few obvious warning signs.",
      "Check requests for money, ID or changed details through another channel.",
      "Some genuine emails look unusual, so don't report everything.",
    ],
    emails: level3,
  },
];