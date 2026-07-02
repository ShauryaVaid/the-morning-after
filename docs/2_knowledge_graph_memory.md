# Knowledge Graph & Memory System

"Doug" isn't just a simple chatbot; he remembers your previous interactions to give highly contextual advice. We achieved this by building a customized **Agentic Pipeline** powered by Cognee instead of a basic, hardcoded RAG (Retrieval-Augmented Generation) system.

## 🧠 The Intelligence Pipeline

When a user sends a message, it doesn't just go straight to an LLM. It passes through our 4-step Agentic Pipeline:

1. **Intent Classifier (`intent.py`)** 
   - Before taking action, the system detects exactly what the user wants. Do they want advice? Are they stating a fact to remember (e.g., "I am allergic to ibuprofen")? Or are they trying to recall a fact?
2. **Recovery Planner (`planner.py`)**
   - Based on the intent, the planner outputs a strict JSON plan dictating whether the Memory Manager should *retrieve*, *store*, or *improve* memories.
3. **Memory Manager (`memory_manager.py`)**
   - Safely wraps the Cognee Python SDK. It interacts with the local knowledge graph (vector/graph store) to securely ingest new facts or search for relevant historical context.
4. **Final Generation**
   - The AI Recovery Agent receives the retrieved memories and constructs a highly contextual prompt for the LLM (Gemini), resulting in personalized advice.

```mermaid
sequenceDiagram
    autonumber
    participant U as User
    participant IC as Intent Classifier
    participant RP as Recovery Planner
    participant MM as Memory Manager
    participant LLM as Gemini LLM
    
    U->>IC: "I drank 3 glasses of water"
    IC->>RP: Intent: Store Fact
    RP->>MM: Action: STORE, Entity: Water
    MM-->>MM: Ingest into Cognee Knowledge Graph
    MM->>LLM: Provide updated Context + Score
    LLM->>U: "Great job! Keep hydrating."
```

## 🕸️ Knowledge Graph Map

Here is how the AI maps out the data it learns about you:

```mermaid
mindmap
  root((User Memory Graph))
    Entities
      Symptoms["Symptoms (Headache, Nausea, etc.)"]
      Consumables["Consumables (Water, Ibuprofen, Alcohol)"]
      Profile["User Profile & Preferences"]
    Relationships
      Drank["Drank at Time"]
      Experienced["Experienced Symptom"]
      Allergic["Allergic to Substance"]
    Derived["Derived Analytics"]
      Score["Recovery Score 0-100"]
      Timeline["Chronological Timeline"]
```

## ⚡ Event-Driven Recovery Engine

To prevent the AI generation process from becoming too slow, we decoupled memory updates and analytics from the main chat loop.

- **Event Bus (`event_bus.py`)**: An asynchronous Pub/Sub broker that separates chat responses from background analytics.
- **Recovery Engine (`recovery_engine.py`)**: Listens for specific events like `CHAT_PROCESSED`. If the engine detects key recovery actions—such as drinking "water" or taking "ibuprofen"—it triggers a background recalculation of the user's **Recovery Score (0-100)**. 
- The LLM is continuously fed this updated score so it knows whether you are improving or deteriorating.

## 🔍 Judge Mode & Explainability

We added specific features to make the "brain" transparent during hackathon pitches:
- **`GET /demo/state`**: A mega-endpoint that dumps the entire internal state of the AI's brain.
- **Explainability**: Doug's responses automatically append bracketed explanations justifying its advice based on its knowledge graph. 
  - *Example: `[DOUG'S BRAIN: I advised this because you previously told me: 'I am allergic to ibuprofen'.]`*
