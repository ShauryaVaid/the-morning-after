# Doug — The Morning After · Architecture

> *The AI Hangover Recovery Companion that demonstrates why persistent AI memory changes user interactions.*
>
> Built for the **Cognee Hackathon**. Cognee is the centerpiece. Every screen, every event, every line of code exists to showcase long-term memory.

---

## 1. Project Principles

The architecture follows five core principles.

1. **Memory First**
   Memory is the primary system of intelligence. The LLM is only responsible for language generation.

2. **Explainability by Default**
   Every recommendation should be traceable to retrieved memories and planner decisions. The "Why this advice?" panel is non-negotiable.

3. **Observability**
   Every stage of the AI pipeline must be visible during execution. Trace IDs, structured logs, the live pipeline panel, and the Judge Mode telemetry.

4. **Modular Architecture**
   Presentation, orchestration, memory, reasoning, and persistence remain completely decoupled. Each folder owns one responsibility.

5. **Production-Ready Engineering**
   The MVP should be extensible without requiring architectural redesign. Swapping LLM providers, swapping the memory backend, swapping the UI — none require re-architecting.

---

## 2. Technical Goals

The implementation must achieve the following engineering goals.

- End-to-end streaming architecture
- Hybrid memory using Cognee (Cloud or local, single API surface)
- Explainable AI decisions
- Event-driven updates
- Real-time observability
- Production-quality frontend
- Modular backend
- Clean API contracts
- Responsive design
- Type-safe architecture
- Survives browser refresh (persistent demo session)

---

## 3. Internal Event Bus

The backend emits internal events whenever significant state changes occur. The bus is an in-process async pub/sub located at `backend/app/services/event_bus.py`.

**Event types**

| Event | When |
|---|---|
| `MessageReceived` | A user message enters the pipeline |
| `IntentDetected` | `IntentEngine` classifies the message |
| `PlannerDecisionMade` | `RecoveryPlanner` returns a memory action plan |
| `MemoryRetrieved` | `MemoryManager` returns recalled context |
| `KnowledgeGraphUpdated` | A node/edge is added or mutated |
| `MemoryRemembered` | `cognee.remember()` succeeds |
| `MemoryImproved` | `cognee.improve()` succeeds |
| `MemoryForgotten` | `cognee.forget()` succeeds |
| `RecoveryScoreUpdated` | `RecoveryEngine` recalculates the score |
| `TimelineUpdated` | A new event is appended to the timeline |
| `ResponseCompleted` | The full pipeline finishes and a response is sent |

**These events power**

- Live Pipeline panel (right sidebar, streaming)
- Knowledge Graph (real-time node/edge updates)
- Timeline (chronological event log)
- Recovery Dashboard (auto-refreshing score)
- Judge Mode (telemetry export)

---

## 4. API Stability

Frontend components must never directly depend on internal service implementations.

All communication occurs through stable REST or Streaming APIs.

Changing internal services should never require frontend modifications.

**Stable surface**

- `GET  /health` — liveness + config echo
- `POST /chat/` — synchronous chat
- `POST /chat/stream` — SSE streaming chat
- `GET  /memory/inspector?session_id=…`
- `GET  /memory/timeline?session_id=…`
- `GET  /memory/graph?session_id=…`
- `GET  /demo/state?session_id=…`
- `GET  /demo/metrics`
- `POST /test-memory?name=…` — judge smoke test

Anything behind these endpoints is free to refactor.

---

## 5. Performance Targets

| Metric | Target |
|---|---|
| Target first response | **< 800 ms** |
| Streaming begins | **< 500 ms** |
| Graph update latency | **< 100 ms** after `remember()` |
| Timeline update | **Real time** |
| Frontend Lighthouse | **90+** |
| Animation FPS | **60 FPS** |
| Cold startup | **< 3 seconds** |

---

## 6. Failure Strategy

The application degrades gracefully.

- **If the LLM fails** → Memory remains available; a deterministic Doug-style response is returned.
- **If Cognee fails** → The user receives a clear explanation; chat continues without memory.
- **If streaming disconnects** → The SSE handler is auto-recoverable per call; the UI surfaces a retry affordance.
- **If graph retrieval fails** → Chat continues; the graph panel shows an empty-state message.
- **If config is missing** → Backend startup fails fast with a clear log line (no silent fallbacks for LLM/Cognee).

Every failure is logged with a trace ID. Every API returns structured errors.

---

## 7. Observability

Every request receives a unique `Trace ID` (read from `X-Trace-ID` header, otherwise generated as a UUID).

**Logged at every stage**

- Request (method, path, trace ID)
- Planner (intent, plan)
- Memory (recall query, response count)
- Cognee (mode: cloud | local, latency)
- LLM (model, latency, fallback flag)
- Streaming (chunk count, total bytes)
- Response (status code, total time)
- Errors (stack + trace ID)

This allows every demo request to be replayed and debugged from a single trace ID.

---

## 8. Folder Philosophy

Each folder owns one responsibility.

```
backend/
└── app/
    ├── api/          # Only HTTP routes.
    │   ├── chat.py       # /chat, /chat/stream
    │   ├── memory.py     # /memory/*
    │   └── demo.py       # /demo/*
    │
    ├── services/     # Business logic.
    │   ├── agent.py           # Reasoning orchestrator
    │   ├── intent.py          # Intent classifier
    │   ├── planner.py         # Memory action planner
    │   ├── memory_manager.py  # Memory writer (only writer)
    │   ├── cognee_service.py  # Cognee wrapper (Cloud + local)
    │   ├── context_builder.py # Context formatter (read-only)
    │   ├── recovery_engine.py # Recovery state machine
    │   ├── graph_service.py   # Graph reader
    │   ├── timeline_service.py# Timeline reader
    │   ├── inspector_service.py# Memory inspector reader
    │   ├── llm.py             # LLM wrapper
    │   └── event_bus.py       # Internal event bus
    │
    ├── prompts/      # Prompt templates.
    │
    ├── utils/        # Shared utilities.
    │   └── config.py    # Pydantic Settings
    │
    └── main.py       # FastAPI app entrypoint

frontend/
├── app/              # Next.js routes.
│   ├── layout.tsx        # Global dark theme
│   ├── page.tsx          # Landing + workspace shell
│   └── globals.css       # Theme variables, utility classes, keyframes
│
├── components/       # Presentation only.
│   ├── Background.tsx
│   ├── Sidebar.tsx
│   ├── Workspace.tsx
│   ├── ContextPanel.tsx
│   ├── Chatscreen.tsx
│   └── screens/          # All feature screens
│
├── services/         # API client (only HTTP).
│   └── api.ts
│
├── store/            # Zustand state.
│   ├── chatStore.ts
│   └── usePipelineStore.ts
│
├── lib/              # Pure utilities.
│   └── session.ts        # Stable demo user ID
│
└── public/           # Static assets.
```

**The rules**

- `api/` only handles HTTP. No business logic.
- `services/` contains all business logic. No HTTP.
- The Memory Manager is the **only** writer to Cognee. No other service calls `cognee.remember` directly.
- The Context Builder is **read-only**. It formats context, never mutates state.
- The Graph / Timeline / Inspector services are **read-only**.
- The frontend never owns business state — the backend is the source of truth.

---

## 9. Deployment Diagram

```
                          User
                            │
                            ▼
                       Next.js (static export)
                            │
                            ▼  (HTTPS / same-origin)
                     Streaming API
                            │
                            ▼
                       FastAPI
                            │
                            ▼
                    AIRecoveryAgent
                       ┌────┴────┐
                       ▼         ▼
                  IntentEngine  RecoveryPlanner
                                  │
                                  ▼
                            MemoryManager
                                  │
                                  ▼
                                Cognee
                                  │
                                  ▼
                          Knowledge Graph
                                  │
                                  ▼
                                  LLM
                                  │
                                  ▼
                              Response
                                  │
                                  ▼
                              Frontend
```

Event fan-out: the EventBus (publish/subscribe) sits between the agent and the read-side services (Graph / Timeline / Inspector / RecoveryEngine), so any service can subscribe to any of the 11 event types without the agent knowing.

---

## 10. The Principle We Measure Success By

> **Success is not measured by how well the chatbot responds.**
>
> **Success is measured by how clearly the application demonstrates memory, reasoning, explainability, and the complete Cognee memory lifecycle through a production-quality user experience.**

---

## What judges will see in 60 seconds

1. Open the URL → Doug greets the user.
2. User says *"I had 4 beers and lost my wallet."*
3. Watch the **Live Pipeline** light up: Intent → Planner → Memory → LLM.
4. Doug responds, *and* the **Knowledge Graph** gains new nodes, the **Timeline** gains new events, the **Recovery Score** updates, the **Memory Inspector** shows the new memory.
5. Refresh the page. The session ID is in `localStorage`. Doug says **"Welcome back"**. Everything is still there.
6. Open Judge Mode in the right sidebar — every event, every intent, every recalled memory is exposed in JSON.

That's the complete Cognee memory lifecycle: **remember() → recall() → improve() → forget()** — visible, persistent, and explainable.
