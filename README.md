# SmartLeaf AI
React + Vite + TypeScript + Tailwind + Three.js frontend, FastAPI backend. **No fake predictions:** without a trained model the app shows "AI model is not connected."

## Run locally
**Backend** (Python 3.10+): see `backend/README.md`
```
cd backend && python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt && cp .env.example .env
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```
**Frontend** (Node 18+):
```
cd frontend && cp .env.example .env && npm install && npm run dev
```
Open http://localhost:5173. API docs: http://localhost:8000/docs.

## Connect a trained model
Follow `backend/model/README.md` (TorchScript `.pt` + `classes.json` + optional `class_info.json`), restart the backend, and check `GET /api/model-status`. Change `MODEL_PATH` in `backend/.env` to use another location. Other frameworks: add a branch in `prediction_service.py`.

## Test on an Android phone
Same Wi‑Fi: find your PC's IP (e.g. 192.168.1.20), set `VITE_API_URL=http://192.168.1.20:8000` in `frontend/.env`, restart `npm run dev`, open `http://192.168.1.20:5173` on the phone (allow ports 5173/8000 in your firewall).
Chrome blocks the live camera on plain `http://` LAN addresses. Options: use **Take photo** / **Upload** (always works); or USB-debug the phone and run `adb reverse tcp:5173 tcp:5173 && adb reverse tcp:8000 tcp:8000`, then open `http://localhost:5173` on the phone (localhost counts as secure, and set `VITE_API_URL=http://localhost:8000`); or serve over HTTPS.

## Notes
Scan history and lab records live in the browser's localStorage. Lab accuracy stats use only entered records.
