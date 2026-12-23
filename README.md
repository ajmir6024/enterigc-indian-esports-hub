# EnterIGC — Enter The Indian Gaming Community (Esports High Performance Hub)

A comprehensive, mobile-first full-stack esports hub built for **Indian gamers and students** using **HTML5, CSS3, Vanilla JavaScript, Node.js, Express.js, and MongoDB (Mongoose)**.

## What’s Inside

### 1. Mobile-First Game Hub & Direct Launcher (`/`)
10 detailed, MongoDB-backed game guides featuring **official direct launch / store / Steam links** and **live session time tracking**:
- **Mobile Esports**: BGMI, Free Fire MAX, Clash of Clans, Call of Duty: Mobile, Pokémon UNITE
- **PC Esports**: VALORANT, Counter-Strike 2, League of Legends, Dota 2, Rocket League

Each game guide modal includes:
- Official Play Store, App Store, Steam `steam://` deep-link, official site & esports portal buttons
- **Qualification Roadmap** (Open Qualifiers → LAN Grand Finals)
- **Entry-Level Scrim Rules** (T3 → T2 → T1 ladder, Discord slot flow, BGMI 10-pt / Free Fire 12-pt systems)
- **Training Routine** (Daily drills, recommended hours, device & FPS tips, roles)
- **Registration Guide & Required Docs** (UID/ID proof/KYC/anti-cheat)
- **Earnings Breakdown** (Illustrative T3/T2/T1 INR monthly ranges + creator paths)

### 2. Complete Interactive Guide To Indian Esports
- **How To Qualify for Tournaments** (step-by-step official ladders & age/device rules)
- **How Entry-Level Scrims Happen** (slot booking, Room ID drops, point tables, scam alerts)
- **How To Train** (mobile claw/gyro, strategy/MOBA, and PC tactical shooter routines)
- **How Players Earn Money (₹)** + **Interactive INR Income Estimator Calculator**
- **How To Register** (interactive saved checklist + Discord slot booking template)

### 3. Live Game Launch & Playtime Tracker (`/portal`)
- Clicking **Launch & Track Time** on any game opens the game’s official link and starts a persistent live stopwatch bar (survives tab switches while playing!).
- **Stop & Save** records elapsed sessions straight into **MongoDB (`GameTimeLog`)** — or queues locally if signed out until login.
- Inside `/portal`: **Per-Game Playtime Breakdown Bar Chart**, Total/Weekly Hours KPIs, Manual Session Logger, Skill Radar, Curriculum Checklist, Drill Logger, Scrim RSVP, and **Coach Console**.

## Demo Accounts (Auto-Seeded)

| Role | Email | Password |
| :--- | :--- | :--- |
| **BGMI Player (`RUDRA_IGL`)** | `aarav.sharma@enterigc.in` | `ApexPlayer2026!` |
| **VALORANT Player (`KAIROS`)** | `maya.chen@ehpp.gg` | `ApexPlayer2026!` |
| **Coach / Admin (`NOVA_Coach`)** | `coach.arjun@enterigc.in` | `ApexCoach2026!` |

## Run Locally

```powershell
cd esports-hpp
npm install
npm start
```
Make sure MongoDB is running (`mongodb://127.0.0.1:27017/esports_hpp`, or update `.env` for MongoDB Atlas).
- Main Hub: **http://localhost:4000**
- Playtime & Athlete Portal: **http://localhost:4000/portal**
- Reset & re-seed DB manually: `node scripts/seed.js --reset`

## New API Endpoints
- `GET /api/games` — Filter/search all Mobile & PC game hubs (`?platform=Mobile|PC&q=...`)
- `GET /api/games/:slug` — Full game guide by slug (`bgmi`, `free-fire-max`, `clash-of-clans`, `valorant`, `cs2`, etc.)
- `POST /api/gametime/log` — Save tracked game / study session to MongoDB (Auth)
- `GET /api/gametime/me` — Aggregated per-game hours, 7-day rolling total & history (Auth)
- `GET /api/gametime/community` — Public community total hours & top games
