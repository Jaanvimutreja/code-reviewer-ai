# Code Reviewer AI

A simple full-stack React + Vite frontend with a Python FastAPI backend for reviewing code via OpenAI.

## Project structure

- `code-reviewer-frontend/` — React + Vite frontend
- `backend/` — Python FastAPI backend
- `.venv/` — Python virtual environment

## Setup

### Backend

1. Activate the virtual environment:
   ```powershell
   .\.venv\Scripts\Activate.ps1
   ```
2. Install backend dependencies:
   ```powershell
   .venv\Scripts\python.exe -m pip install -r backend/requirements.txt
   ```
3. Create `backend/.env` from `backend/.env.example` and add your OpenAI API key:
   ```text
   OPENAI_API_KEY=your_openai_api_key_here
   ```

### Frontend

1. Install npm dependencies:
   ```powershell
   cd code-reviewer-frontend
   npm install
   ```

## Running the project

### Backend

From the project root:
```powershell
.venv\Scripts\python.exe -m uvicorn backend.main:app --host 127.0.0.1 --port 8000 --reload
```

### Frontend

From `code-reviewer-frontend/`:
```powershell
npm run dev
```

Then open the local Vite URL shown by the frontend server, and the frontend will call the backend at `http://127.0.0.1:8000/review`.

## Notes

- Ensure `backend/.env` exists with `OPENAI_API_KEY`.
- The frontend build is powered by Vite and React.
- The backend uses FastAPI and OpenAI's Python client.

## Useful commands

- Frontend dev server: `npm run dev`
- Frontend build: `npm run build`
- Backend syntax check: `.venv\Scripts\python.exe -m py_compile backend/main.py`
