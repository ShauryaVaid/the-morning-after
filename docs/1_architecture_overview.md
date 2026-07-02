# Architecture Overview: The Morning After

Welcome to the architectural documentation for **"Doug"**, your AI hangover companion! This document breaks down the overall structure of both the backend and frontend components.

## 🏗️ High-Level System Architecture

At its core, "Doug" uses a state-of-the-art **Agentic AI Memory System** that is completely decoupled with an Event Bus and wrapped in a production-ready application.

### The Stack
- **Frontend**: A modern, responsive Next.js application built with React and TypeScript, providing an interactive chat interface for users to talk to Doug.
- **Backend**: A robust FastAPI Python application that orchestrates the AI logic, memory management, and data retrieval.

### Diagram: Event-Driven Flow
The system is built around a non-linear, event-driven architecture designed specifically for AI memory retention and recovery tracking.

```mermaid
graph TD
    User([User Chat]) -->|POST /chat| Agent[AI Recovery Agent]
    
    subgraph Intelligence Core
        Agent -->|Classify| Intent[Intent Engine]
        Intent -->|Decision| Planner[Recovery Planner]
        Planner -->|JSON Action| MemManager[Memory Manager]
        MemManager <--> Cognee[Cognee Local SDK]
    end
    
    MemManager -->|Retrieval| Agent
    Agent -->|System Prompt| LLM[Gemini LLM]
    LLM -->|Advice| User
    
    subgraph Event System
        Agent -.->|CHAT_PROCESSED| EventBus[Event Bus]
        MemManager -.->|MEMORY_UPDATED| EventBus
        EventBus -.-> RecoveryEngine[Recovery Engine]
    end
    
    RecoveryEngine -->|Updates| Score[Recovery Score 0-100]
    RecoveryEngine -->|Updates| Timeline[Chronological Timeline]
```

## 📁 Repository Structure

```mermaid
mindmap
  root((Doug Architecture))
    Frontend
      Next.js Framework
      React Components
      TypeScript
      Tailwind / Glassmorphism
    Backend
      FastAPI App
      Python
      Cognee Memory SDK
    Intelligence Core
      Intent Classifier
      Recovery Planner
      Memory Manager
    Event System
      Async Event Bus
      Recovery Engine
```

### The Backend (`/backend` and root `main.py`)
The backend is organized to keep domain logic decoupled:
- `main.py` (Root): The FastAPI entry point that serves the backend API endpoints and statically serves the Next.js frontend.
- `backend/app/`: Contains the core application logic.
  - `api/`: API route definitions.
  - `services/`: Service layer containing the Intelligence Core (Intent Engine, Memory Manager, etc.).
  - `utils/`: Helper functions.
- `backend/Dockerfile` & `backend/docker-compose.yml`: For containerized deployments.

### The Frontend (`/frontend`)
The frontend is a standard Next.js directory structure:
- `app/` / `components/`: React components building the chat interface and dashboard.
- `services/`: API clients (like `api.ts`) to communicate with the FastAPI backend.
- `styles/` & `public/`: UI assets and styling for the modern glassmorphism design.

In the next document, we will dive deeper into the AI Memory and Knowledge Graph system.
