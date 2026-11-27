# SmartLeaf AI – backend
```
python -m venv .venv && source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```
Docs: http://localhost:8000/docs. Without a model, `/api/predict` returns 503 and the UI shows the "model not connected" state. See `model/README.md` to connect a model.
