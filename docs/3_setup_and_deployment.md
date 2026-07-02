# Setup, Deployment, & Observability

This document details how to run "Doug" on your local machine, deploy it via Docker, and track its performance in production.

## 🚀 Running Locally

Here is a visual map of how the different components are served depending on your environment:

```mermaid
graph TD
    subgraph Local Development
        Dev([Developer]) -->|python main.py| FastAPI[FastAPI :8000]
        FastAPI -->|Serves Static Files| NextJS[Next.js 'out' Dir]
        FastAPI -->|Launches| WebView[PyWebView Desktop Window]
    end
    
    subgraph Docker Deployment
        DockerCmd([docker-compose up]) --> Container[Docker Container]
        Container --> API[Containerized FastAPI]
        Container --> Vol[(Persistent Cognee Volume)]
    end
```

To run the application natively on your machine:

1. **Install Dependencies**
   - Navigate to the `backend` folder and install the python dependencies:
     ```bash
     cd backend
     pip install -r requirements.txt
     ```
   - (Optional) Navigate to the `frontend` folder and run `npm install` then `npm run build` to compile the static Next.js application if you are doing UI work.

2. **Run the Backend Entrypoint**
   - Start the FastAPI server from the root directory:
     ```bash
     # From the root directory (where main.py and .env live)
     python main.py
     ```
   - This script runs the FastAPI backend on `http://127.0.0.1:8000`, statically serves the frontend out of `frontend/out`, and even launches a PyWebView window for a native desktop feel!

## 🐳 Running via Docker

For a consistent and isolated environment, you can run the system using Docker.

```bash
cd backend
docker-compose up --build
```
*Note: The `docker-compose.yml` is configured to mount the Cognee database volume, ensuring that the AI's graph memories survive container restarts.*

## 📊 Production & Observability

To ensure the system runs smoothly in production, we implemented robust tracing:

- **Trace IDs**: Every request entering the system is assigned a unique `UUID`. This trace ID follows the request from the FastAPI middleware all the way down into the depths of the Python `logging` system. This is invaluable when debugging complex agentic workflows.
- **Rate Limits & API Costs**: 
  > [!WARNING]
  > **LLM Rate Limits**
  > The pipeline uses Gemini, and the Free Tier has a strict limit of 20 requests per minute. Because the pipeline makes multiple LLM calls per chat message (Intent Classification -> Planning -> Final Generation), it's easy to hit a `429 Quota Exceeded` error if you chat too quickly. If demonstrating live, slow your cadence or upgrade your API tier.
