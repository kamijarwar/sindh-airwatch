# Sindh AirWatch

AI-powered air quality monitoring, weather tracking, and forecasting web application for cities, towns, and GPS locations across Sindh, Pakistan.

- **Live App:** https://sindh-airwatch-pk.vercel.app
- **GitHub Repository:** https://github.com/kamijarwar/sindh-airwatch

---

## Overview

Sindh AirWatch provides real-time air quality index (AQI), weather telemetry, 24-hour and 7-day forecasts, 30-day trend history, city rankings, and health advisories across Sindh. The interface supports **Urdu (default)**, **Sindhi**, **Roman Urdu**, and **English**, with automatic Right-to-Left (RTL) layout switching for Urdu and Sindhi.

---

## Tech Stack & Architecture

- **Frontend:** React (frontend/src/App.jsx, frontend/src/index.css, frontend/index.html)
- **Backend API:** FastAPI (api.py, place_search.py)
- **Machine Learning & Data Processing:** Python, Pandas, NumPy, Scikit-learn, XGBoost, Random Forest
- **External Data Sources:** Open-Meteo and OpenAQ APIs
- **Deployment:** Vercel (frontend / web deployment), GitHub (kamijarwar/sindh-airwatch)

### Key API Endpoints (api.py)

- GET /api/health - Backend health status check
- GET /api/cities - Supported Sindh cities list
- GET /api/nearest - Nearest Sindh city lookup from latitude/longitude
- GET /api/suggest - Live search suggestions across towns, districts, and cities
- GET /api/place - Current AQI/weather, 24-hour critical forecast highlights, and 7-day daily forecast (daily_7d)
- GET /api/ranking - City AQI rankings across Sindh
- GET /api/trends - 24-hour, 7-day, and 30-day trend datasets

---

## Work Completed (A to Z)

1. **Multi-Language Localization & Default Urdu:**
   - Set default UI language to Urdu (ur) in frontend/src/App.jsx.
   - Added localized strings across navigation, temperature unit toggles (C / F), alert banners (Severe Air Quality Alert, Unhealthy Air for Sensitive Groups, Extreme Heatwave Alert), student and asthma/sensitive group advisories, 24-hour clear status messages, and 7-day weekday names (Mon-Sun) in Urdu, Sindhi, Roman Urdu, and English.
   - Configured document.documentElement.dir (rtl / ltr) and .rtl body styling dynamically on language change.

2. **RTL & Typography Polish:**
   - Wrapped wind speed readouts (km/h) in an LTR span element so numbers and units do not flip in RTL mode.
   - Added a thin, sleek custom scrollbar in frontend/src/index.css.

3. **UI Icons & Visual Polish:**
   - Replaced text/letter placeholders in health advice cards with custom inline SVG icons.
   - Added 24-hour critical forecast highlighting, health and weather alerts, 24h / 7d / 30d trend views, live search suggestions, and Auto-GPS location detection with Karachi fallback.

4. **Workspace Cleanup & Git Setup:**
   - Removed 20 zero-byte junk files from the project root.
   - Initialized Git in Karachi_air_watch_new, linked https://github.com/kamijarwar/sindh-airwatch.git, fetched origin/main, aligned branch main, and pushed updates.

---

## Errors Encountered & Fixes Applied

1. **fatal: not a git repository (or any of the parent directories): .git**
   - Cause: Git commands were run before initializing a repository in the project folder.
   - Fix: Ran git init, added remote origin https://github.com/kamijarwar/sindh-airwatch.git, fetched origin, ran git reset origin/main, and set branch main.

2. **re.PatternError: bad escape \u and SyntaxError: unterminated triple-quoted string literal**
   - Cause: Backslash and Unicode escape sequences inside inline CMD Python string replacements caused regex escape and quote parsing errors.
   - Fix: Applied targeted .replace() updates directly on frontend/src/App.jsx with clean escaping and verified line-by-line output.

3. **remote: Permission to kamijarwar/sindh-airwatch.git denied to hasnainsainch. (HTTP 403)**
   - Cause: Windows Credential Manager was using an older GitHub account (hasnainsainch) instead of kamijarwar.
   - Fix: Updated remote URL to https://kamijarwar@github.com/kamijarwar/sindh-airwatch.git, deleted cached credentials via cmdkey /delete:git:https://github.com, and completed browser login for kamijarwar.

4. **warning: in the working copy of frontend/src/index.css, LF will be replaced by CRLF**
   - Cause: Line-ending difference between LF and CRLF on Windows when staging index.css.
   - Fix: Normal Git line-ending notice on Windows; staging and commit 0d4dc57 completed without error.

5. **ModuleNotFoundError: No module named fastapi**
   - Cause: Running uvicorn outside the project virtual environment or in an environment missing fastapi.
   - Fix: Run commands using venv\Scripts\python.exe or install project dependencies inside venv.

---

## Commit & Deployment Log

- **Latest Frontend Push (0d4dc57):** UI polish, SVG health icons, full Urdu/Sindhi translations, default Urdu pushed to origin/main (https://github.com/kamijarwar/sindh-airwatch).
- **Pending Local Modifications:** api.py, place_search.py, frontend/index.html, README.md, and frontend/public/sitemap.xml remain in the working tree for separate review or commit.
- **Live Verification:** Open https://sindh-airwatch-pk.vercel.app after Vercel completes its build and press Ctrl + Shift + R to hard-refresh cached assets.

---

## Local Setup & Commands

### Backend (FastAPI)

venv\Scripts\python.exe -m uvicorn api:app --reload

### Frontend (React)

cd frontend
npm install
npm run dev

### Push Frontend Updates to GitHub

git add frontend/src/App.jsx frontend/src/index.css
git commit -m "UI polish, SVG health icons, full Urdu/Sindhi translations, default Urdu"
git push origin main
