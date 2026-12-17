# Scam Spotter

**Module:** KV6014 Cyber Security Engagement | **Group:** LB6

Organisation code: 77B6A55C511B4331
Admin Login -
Username: samuel.eshete@hotmail.com
Password: scamspotter

Scam Spotter is a browser-based phishing awareness game. Users report suspicious emails in an Outlook-style inbox, choose why, and learn from an explanation of every email. Users can play as a guest, or join with an organisation code so an admin can view their results.

## Challenge
**Challenge Task 3:** *Cyber Security Engagement*

We focused on phishing. Users practise the real guideline (reporting suspicious emails and saying why), build awareness through realistic emails at three difficulty levels, and learn what to do if they fall for a scam.

## Route
**Route C (Implementation Led).** The project is an almost fully functional prototype, built mainly with frameworks and services (React, Vite, Fluent UI and Supabase) rather than custom algorithms. Our testing covers the implemented features (unit tests and scripted manual tests, see Log Task 3).

**Built:** the inbox, reporting with reasons, flagging, three levels of 10 emails, timer, scoring and feedback, "what to do if you fell for a scam" steps, guest mode, organisation code login with saved results, and an admin screen with a print view.

**Designed but not built:** timer options (Pause, Extended, Untimed), the full "Get Ready" and final summary screens, admin search and PDF export, and two-factor admin sign-in. User testing was done and explained in the video.

## System details

### Run it (guest mode, no setup)
You need Node.js 20.19 or newer. In the project's top folder:

```bash
npm install
npm run dev
```

Open `http://localhost:5173/` and click **Continue as guest**.

### Organisation user and admin logins
These need the database connection. The `.env.local` file in this zip contains it. If it is missing, create `.env.local` in the top folder with:

```
VITE_SUPABASE_URL=https://pkrljfzsyfvmzmerghbl.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_G45A-zYz0xUzwhXiLovesw_G3GNKgUC
```

Then restart `npm run dev`.

| Role | What to enter |
|---|---|
| Organisation user | Organisation code: `77B6A55C511B4331`. Name or ID: anything, for example `Marker 1` |
| Admin | Click **Admin login**. Email: `samuel.eshete@hotmail.com`. Password: `scamspotter` |

Suggested route: join as an organisation user, finish Level 1 (the result is saved), then sign in as admin and open the user's results and print view. These are demo logins for marking only.

### Other commands
`npm test` runs the unit tests. `npm run build` builds the site.

### Re-creating the database (only if needed)
Create a free Supabase project, run `supabase/schema.sql` in its SQL Editor, create an admin user, then run `supabase/setup-example.sql` with your own organisation code and admin email. Turn off public sign-ups, and put the project's URL and publishable key in `.env.local`.

## Links
- **GitHub repository:** https://github.com/sam4cpu/scam-spotter
- **Demonstration video:** KV6014 - LB6 - Demo Video.mp4
- **Project log (Log Tasks 1 to 4):** submitted separately.
