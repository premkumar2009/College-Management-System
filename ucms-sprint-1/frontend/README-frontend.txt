UCMS Frontend — static fallback
-------------------------------

A static fallback build has been added to `dist/` so you can open the frontend UI
without installing Node or running the development server.

How to view (static):
- Open `dist/index.html` in your browser (double-click or right-click -> Open with...)

How to run full dev server (recommended):
1. Install Node.js v18+ from https://nodejs.org
2. Open PowerShell in the frontend folder and (optionally) run:
   Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
3. Run:
   npm cache clean --force
   npm install --legacy-peer-deps
   npm run dev
4. Open the URL shown in the terminal (usually http://localhost:5173)

Why this fallback?
- Your machine had npm install errors (Windows EPERM / corrupted node_modules).
- This fallback allows immediate UI access while we fix dev-environment issues.

If you want me to keep trying to fix package.json and dependencies so `npm install` succeeds on your machine,
reply "fix deps" and I'll adjust package.json to loosen versions and remove optional broken packages, then rezip.