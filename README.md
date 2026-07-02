# The Morning After

A dark, neon, glassmorphic AI hangover-recovery companion that demonstrates the **complete Cognee memory lifecycle** — `remember()` → `recall()` → `improve()` → `forget()` — through a production-quality user experience.

Built for the **Cognee Hackathon**.

- **Backend:** FastAPI + Cognee (Cloud or local) + Gemini
- **Frontend:** Next.js 16 (static export) + Zustand + Framer Motion + React Flow
- **State of truth:** `.env` — the only place where keys, ports, and origins live

## Quickstart

```bash
# 1. Configure env
cp .env.example .env  # or use the existing .env
# fill in COGNEE_API_KEY, LLM_API_KEY, etc.

# 2. Install Python deps
cd backend
python -m pip install -r requirements.txt
cd ..

# 3. Install + build the frontend
cd frontend
npm install
npm run build       # produces frontend/out
cd ..

# 4. Run the whole thing
python main.py      # opens PyWebView window pointing at http://127.0.0.1:8000
```

If you'd rather not use PyWebView, you can run the server directly:

```bash
cd backend
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000
# then visit http://127.0.0.1:8000
```

## Local dev (two servers)

```bash
# Terminal 1
cd backend && python -m uvicorn app.main:app --reload --port 8000

# Terminal 2
cd frontend
cp .env.example .env.local      # sets NEXT_PUBLIC_API_BASE=http://127.0.0.1:8000
npm run dev                     # http://localhost:3000
```

## Deployment

The exact same code deploys to Cognee Cloud (or any host). The FastAPI app serves the built frontend at the same origin, so there are no CORS or cross-origin issues.

```bash
# 1. Build the frontend
cd frontend && npm run build && cd ..

# 2. Upload the whole repo (excluding .venv, node_modules, .next, out)
#    to your host.

# 3. Set environment variables on the host (same keys as .env).

# 4. Start the server
python main.py   # or: cd backend && python -m uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

## Project structure

See [ARCHITECTURE.md](./ARCHITECTURE.md) for the full layout and the 10 architecture additions.

```
.
├── main.py                       # entry: serves frontend/out + FastAPI
├── ARCHITECTURE.md               # 10-section architecture doc
├── .env                          # all secrets
├── backend/
│   ├── requirements.txt
│   └── app/
│       ├── main.py               # FastAPI
│       ├── api/                  # HTTP routes
│       ├── services/             # business logic
│       ├── prompts/              # prompt templates
│       └── utils/                # config
└── frontend/
    ├── .env.example              # NEXT_PUBLIC_API_BASE
    ├── package.json
    ├── next.config.mjs
    └── app / components / services / store / lib
```

## Key files

- `backend/app/services/agent.py` — the orchestrator that wires the whole pipeline
- `backend/app/services/cognee_service.py` — Cloud + local Cognee wrapper
- `frontend/app/page.tsx` — landing + workspace shell
- `frontend/components/Chatscreen.tsx` — chat with SSE streaming
- `frontend/lib/session.ts` — stable demo user ID

## License

MIT.
