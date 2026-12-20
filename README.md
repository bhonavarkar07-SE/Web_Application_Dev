# SkillBridge — Skill Gap Analyzer

A responsive career-planning web app built with React, Vite, Tailwind CSS, Express and SQLite.

## Features

- Responsive landing page, registration, login and dashboard.
- Password hashing with bcrypt and signed JWT sessions.
- PDF resume upload and text extraction (5 MB limit).
- Manual skill entry with validation and duplicate prevention.
- Five sample target roles and three experience levels.
- Weighted skill matching, percentage score and prioritized gaps.
- Course/documentation links, example companies and an 8-week roadmap.
- SQLite persistence for users and profiles.

## Requirements

- Node.js 20 or newer (recommended).
- npm.

## Setup

1. Extract the project folder.
2. Open a terminal in the `skill-gap-analyzer` folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Create your local environment file by copying `.env.example` to `.env`.

   macOS/Linux:

   ```bash
   cp .env.example .env
   ```

   Windows PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

5. Replace `JWT_SECRET` in `.env` with a long random secret (at least 24 characters). Do not commit `.env`.
6. Start frontend and backend together:

   ```bash
   npm run dev
   ```

7. Open `http://localhost:5173`.

The API runs on `http://localhost:4000`. SQLite creates `server/data/skillgap.sqlite` automatically.

## Production build

```bash
npm run build
npm start
```

The current Express server exposes the API only. To deploy the frontend, serve the generated `dist` directory with a static host and configure `/api` to proxy to the Express service. Set `CLIENT_ORIGIN` to the deployed frontend origin.

## Project structure

```text
skill-gap-analyzer/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .env.example
├── .gitignore
├── README.md
├── server/
│   ├── index.js
│   ├── db.js
│   ├── analyzer.js
│   ├── data/
│   │   └── careers.js
│   └── middleware/
│       └── auth.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles.css
    ├── lib/
    │   └── api.js
    ├── components/
    │   ├── AppShell.jsx
    │   ├── Brand.jsx
    │   ├── ProtectedRoute.jsx
    │   ├── ScoreRing.jsx
    │   └── SkillInput.jsx
    └── pages/
        ├── Landing.jsx
        ├── Auth.jsx
        ├── Dashboard.jsx
        └── Analyze.jsx
```

## How the analysis works

The app compares entered skills against a curated role profile. Each required skill has a target level and weight. A skill entered by the user is counted as basic evidence (level 2, capped at the target level). The weighted match score is:

`sum((user level / required level) * skill weight) / sum(skill weights) * 100`

This is a transparent heuristic, not an AI assessment. The app cannot prove proficiency or evaluate project quality. Resume extraction only detects a list of known skill keywords; users should review the detected skills.

## Security and limitations

- Passwords are hashed; raw passwords are not stored.
- JWT secret is read from `.env`; no API key is required.
- Uploaded PDF bytes are processed in memory; original files are not saved.
- Add HTTPS, rate limiting, stricter security headers, refresh-token/session revocation, CSRF protections where applicable, monitoring, and managed secrets before public production deployment.
- The sample career profiles, course links and company lists are static starter data. They do not represent live job vacancies or guarantee hiring.
- This starter does not use an external LLM. Add one only behind a server endpoint, with credentials stored in environment variables and user consent for sending resume data to that provider.
