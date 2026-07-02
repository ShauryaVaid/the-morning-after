from fastapi import FastAPI, Depends, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from contextvars import ContextVar
import uuid
import logging
import time

# Trace ID Context Variable
trace_id_ctx: ContextVar[str] = ContextVar("trace_id", default="unknown")

# Configure root logger to include Trace ID
class TraceFilter(logging.Filter):
    def filter(self, record):
        record.trace_id = trace_id_ctx.get()
        return True

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] [%(trace_id)s] %(name)s - %(message)s"
)
for handler in logging.getLogger().handlers:
    handler.addFilter(TraceFilter())

logger = logging.getLogger(__name__)

from app.utils.config import settings
from app.services.cognee_service import CogneeService

app = FastAPI(
    title=settings.APP_NAME,
    description="The Morning After - AI Recovery Companion Backend",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.middleware("http")
async def add_trace_id_middleware(request: Request, call_next):
    trace_id = request.headers.get("X-Trace-ID", str(uuid.uuid4()))
    trace_id_ctx.set(trace_id)
    
    start_time = time.time()
    logger.info(f"Incoming request: {request.method} {request.url.path}")
    
    response = await call_next(request)
    
    process_time = time.time() - start_time
    response.headers["X-Trace-ID"] = trace_id
    response.headers["X-Process-Time"] = str(process_time)
    logger.info(f"Completed request in {process_time:.4f}s with status {response.status_code}")
    
    return response

@app.middleware("http")
async def mock_jwt_middleware(request: Request, call_next):
    # Skip auth for /health
    if request.url.path == "/health":
        return await call_next(request)
        
    auth_header = request.headers.get("Authorization")
    # For hackathon demo, we just log it or require a basic Bearer string
    # In production, this would validate a real JWT via PyJWT
    if not auth_header or not auth_header.startswith("Bearer "):
        # In a real environment, raise HTTPException. We log it instead to avoid breaking frontend blindly.
        logger.warning("No Bearer token found. Proceeding in Demo/Hackathon mode.")
        
    return await call_next(request)

from app.api.chat import router as chat_router
from app.api.memory import router as memory_router
from app.api.demo import router as demo_router

app.include_router(chat_router)
app.include_router(memory_router)
app.include_router(demo_router)

# Mount static frontend files if uvicorn is run directly
import os
from fastapi.staticfiles import StaticFiles

base_dir = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
static_dir = os.path.join(base_dir, "frontend", "out")
has_static = any(getattr(route, "name", None) == "static" for route in app.routes)
if not has_static and os.path.exists(static_dir):
    app.mount("/", StaticFiles(directory=static_dir, html=True), name="static")

@app.get("/health")
async def health_check():
    """
    Simple API to verify the backend is up.
    """
    return {
        "status": "ok",
        "app": settings.APP_NAME,
        "environment": settings.ENVIRONMENT,
        "cognee_mode": "cloud" if settings.cognee_uses_cloud else "local",
        "llm_model": settings.LLM_MODEL,
    }

@app.post("/test-memory")
async def test_memory(name: str):
    """
    Milestone Checkpoint 1: Doug remembers my name and recalls it.
    """
    text_to_remember = f"My name is {name}."
    
    # 1. Remember
    remember_res = await CogneeService.remember(data=text_to_remember, dataset_name="milestone_test")
    if remember_res.get("status") == "error":
        raise HTTPException(status_code=500, detail=remember_res.get("error"))
    
    # 2. Recall
    recall_res = await CogneeService.recall(query="What is my name?")
    if recall_res.get("status") == "error":
        raise HTTPException(status_code=500, detail=recall_res.get("error"))
        
    # 3. Clean up (Forget)
    await CogneeService.forget(dataset_name="milestone_test")
    
    return {
        "status": "success",
        "remembered": text_to_remember,
        "recalled": recall_res.get("result")
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host=settings.HOST, port=settings.PORT, log_level="info")
