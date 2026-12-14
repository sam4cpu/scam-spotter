# Scam Spotter

Organisation code: 77B6A55C511B4331
Admin Login: 
Username: samuel.eshete@hotmail.com
Password: scamspotter

A browser-based phishing awareness game. Players work through three timed levels in an Outlook-style inbox, report the emails they think are scams (and say why), and learn from an explanation of every email afterwards. It is built for adults aged 18 to 65.

Players can play as a **guest** (nothing is saved) or **join with an organisation code**, in which case their scores are saved and the organisation's admin can view and print them.

## Why it's different

Free phishing quizzes (such as Google's Jigsaw quiz, SonicWall's Phishing IQ Test and CanIPhish's quiz) ask players to label each email "phishing" or "legitimate". Scam Spotter asks players to do what they would do in real life: **report the email and choose why**.

- Bonus points are only awarded for the correct reason.
- Reporting a genuine email loses points, so reporting everything doesn't win.
- The levels get harder to spot: Easy, Medium and Hard.
- After each level, every email is explained, including what could have happened, and there is guidance on what to do if you fell for a scam.

## Features

| Area | What it does |
|---|---|
| Inbox | Outlook-style layout built with Fluent UI: folder list, message list with unread styling, and a reading pane with the sender's name and address |
| Reporting | A Report menu with seven reasons, a highlighted flag on reported emails, a flag button to remove the report, and "Change reason" |
| Safe links | Links show their real address on hover or focus, but cannot be opened. Attachments are shown but cannot be opened |
| Levels | Three levels of 10 emails each (6 scams and 4 genuine), with a tips brief before each |
| Timer | A countdown per level that ends the level automatically at zero |
| Scoring | Points per email, a bonus for the correct reason, penalties for wrong reports and missed scams, a score message, and a total across levels |
| Learning | Why each scam was a scam, what could have happened, why a genuine email was genuine, and steps to take if you fell for a scam |
| Login | Guest mode, or an organisation code plus a name or ID |
| Admin | A separate admin login, a table of the organisation's players with scores per level and a total, and a print view |

## Tech stack

| Tool | Used for |
|---|---|
| React + Vite | The front end. Components update as the player interacts |
| React hooks | `useReducer` keeps reports and score logic in one place, `useEffect` runs the timer, `useState` handles small interface details |
| Fluent UI React (`@fluentui/react-components`, `@fluentui/react-icons`) | Microsoft's design system, used for the Outlook look, the Report menu, buttons, tooltips and icons |
| CSS | Layout, colours from Fluent's design tokens, and print styles |
| JSON files | The emails for each level. New or harder scams can be added without changing code |
| Supabase (Postgres, Auth) | Saves organisation results and signs the admin in. Row Level Security keeps each organisation's data separate |
| Vitest | Unit tests for the scoring, reducer and content rules |
| GitHub and Vercel | GitHub stores the code. Vercel is the intended host (see Deploying) |

## Getting started

You need Node.js 20.19 or newer and npm.

```bash
git clone https://github.com/sam4cpu/scam-spotter.git
cd scam-spotter
npm install
npm run dev
```

Open the address it prints, usually `http://localhost:5173/`. Guest play works straight away.

### Turn on organisation login and the admin screen

These need a Supabase project. Without one, the app still runs, but only for guests.

1. Create a project at [supabase.com](https://supabase.com).
2. Open the SQL Editor, paste in `supabase/schema.sql` and run it once. It creates the tables, the Row Level Security rules and two functions.
3. In Authentication, then Users, create the admin's account (email and password) and tick "Auto Confirm User".
4. Edit `supabase/setup-example.sql` with your organisation's name, a **long random organisation code** and the admin's email, then run it. This creates the organisation and links the admin to it.
5. In Authentication, turn off public sign-ups, so only accounts you create can sign in.
6. Copy `.env.example` to `.env.local` and fill in your project's URL and publishable key (find them under Connect, or Settings, then API Keys):

   ```
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key_here
   ```

7. Restart `npm run dev`. Vite only reads `.env.local` when it starts.

Never commit `.env.local`, your organisation code or a Supabase secret key.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the app locally |
| `npm test` | Runs the unit tests |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Serves the built site locally |
| `npm run lint` | Checks the code with ESLint |

## How scoring works

| Situation | Points |
|---|---|
| A scam reported | +100 |
| A scam reported with the correct reason | +25 bonus |
| A genuine email reported by mistake | -25 |
| A scam left unreported when the level ends | -50 |
| A genuine email left alone | 0 |

The best possible score is 125 for each scam, so 750 for a level with six scams. The score message depends on the share of that maximum: 80% or more, 40% to 79%, and below 40%. There are no points for speed, because rewarding speed encourages snap decisions.

All of the numbers are in `src/logic/scoring.js`.

## Adding or editing emails

Each level's emails are in `src/data/level1.json`, `level2.json` and `level3.json`. Each email looks like this:

```json
{
  "id": 2,
  "sender": "IT Support <helpdesk@examp1e-support.example>",
  "subject": "Your password expires today",
  "body": "Dear User,\n\nYour password will expire in 2 hours...",
  "links": [{ "text": "Keep my account", "realUrl": "http://login-verify.example/account" }],
  "isScam": true,
  "correctReason": "The sender address looks wrong",
  "difficulty": "easy",
  "summary": "Why it was a scam.",
  "consequence": "What could have happened.",
  "safeReply": ""
}
```

- For a genuine email, set `isScam` to `false`, leave `correctReason` as `""`, and fill in `safeReply`.
- `correctReason` must match one of the reasons in `src/data/reasons.js` exactly.
- A line such as `[Attachment: invoice.zip]` in the body is shown as an attachment.
- Use only made-up names and `.example` addresses, so nothing points at a real company or website.

`src/data/levels.test.js` checks that each level has 10 emails (6 scams and 4 genuine), that every field is present, that reasons are valid, and that only fictional addresses are used. Level titles, tips and timer lengths are in `src/data/levels.js`.

## Project structure

```
src/
├── components/   screens and parts of the screens (inbox, email, level, results, admin and so on)
├── data/         the emails, level settings, report reasons and safety steps
├── lib/          the Supabase client and the functions that talk to it
├── logic/        scoring, the reducer, the admin summaries, helpers and their tests
├── App.jsx       decides which screen to show
├── main.jsx      starts the app inside Fluent's provider
└── index.css     styles
supabase/         database set-up (schema.sql, setup-example.sql)
```

## Data and privacy

- **Guest play stores nothing.** Everything stays in the browser and is lost when the page closes.
- **Organisation play stores** the name or ID the player types, and for each finished level the level, score, maximum score and date.
- **Only that organisation's admin can read it.** The admin signs in with their own account, and Row Level Security means they only ever receive their own organisation's rows.
- **Players have no accounts or passwords.** The database functions check the organisation code on the server, so the list of codes is never sent to the browser.
- If the site is hosted, the hosting provider keeps standard access logs.

## Security notes and known limits

- A name is not a login. Anyone with the organisation code could type another person's name. Ask players to use a full name or an ID.
- Scores are sent by the browser, so a technical user could submit a made-up score. The database only checks that it is possible. This is a training tool, not an assessment.
- The organisation code is the only gate to joining. Use a long random code and change it if it leaks. There is no limit on wrong guesses yet.
- The answers are in the page's JSON, so a technical user could read which emails are scams.
- If an admin runs a level more than once, every attempt is stored and the admin screen shows the latest.

## Testing

```bash
npm test
```

The tests cover scoring, the reducer (including that finishing twice doesn't change the score), the timer's time formatting, the admin summaries, the helpers that read emails, and the content rules for all 30 emails. The database rules were tested separately against Postgres: visitors can't read tables, bad codes and impossible scores are rejected, and one organisation's admin can't see another's data.

An optional end-to-end test, `flow.test.jsx`, clicks through the real screens in a simulated browser. It needs `jsdom`, `@testing-library/react`, `@testing-library/user-event` and `@testing-library/dom` as dev dependencies, and it should be saved in `src/`.

## Deploying

The app runs locally with `npm run dev`. It is also a static site, so it can be deployed to Vercel from GitHub: import the repository, add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` under Environment Variables, and deploy. Without those two variables, a hosted copy works for guests only.

Supabase's free projects pause when they're inactive, so check the project is running before any demo.

## Notes

- The advice in "If you fell for a scam" is for the UK. Check the contacts in `src/data/safetysteps.js` before release, because services change. Report Fraud replaced Action Fraud in December 2025.
- The emails, organisations and names in the game are fictional.
