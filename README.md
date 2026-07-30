# Financial Compass

A beginner-friendly personal finance app for Android, iPhone, and web.

## What version 1 does

- Starts completely empty: no fake transactions.
- Guides you through a first-time financial setup.
- Tracks income, expenses, accounts, and goals.
- Calculates how much remains after monthly obligations.
- Stores data locally on the device/browser.
- Includes a FastAPI backend skeleton for future cloud synchronization.

## Recommended first run

### 1. Install prerequisites

- Node.js LTS
- Python 3.11+
- VS Code
- Expo Go on your phone

### 2. Start the frontend

```powershell
cd frontend
npm install
npx expo start
```

Then:

- Scan the QR code with Expo Go on your phone.
- Press `w` to open the web/desktop version.

### 3. Optional: start the backend

The first app version does not require the backend. It is included for the next cloud-sync milestone.

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Open `http://127.0.0.1:8000/docs` to see the API documentation.

## Your suggested initial values

- Monthly salary: COP 4,300,000
- Personal spending ceiling: COP 1,000,000
- Household contribution: COP 1,000,000
- Existing savings: COP 3,000,000
- Emergency target: COP 12,000,000

These are not preloaded. Enter them during onboarding so you understand where each number comes from.

## Project structure

- `frontend/`: Expo universal app for Android, iOS, and web
- `backend/`: FastAPI API skeleton for later synchronization
- `ROADMAP.md`: development stages and what comes next
