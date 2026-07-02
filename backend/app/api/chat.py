from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from typing import Dict, Any
from app.services.agent import AIRecoveryAgent

router = APIRouter(prefix="/chat", tags=["Chat"])

class ChatRequest(BaseModel):
    message: str
    session_id: str = "default_session"

class ChatResponse(BaseModel):
    response: str
    metadata: Dict[str, Any]

@router.post("/", response_model=ChatResponse)
async def chat_endpoint(req: ChatRequest):
    """
    Main chat endpoint. Routes request to the AI Recovery Agent.
    """
    try:
        result = await AIRecoveryAgent.process_message(req.message, req.session_id)
        return ChatResponse(**result)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/stream")
async def chat_stream_endpoint(req: ChatRequest):
    """
    Streaming chat endpoint. Yields SSE events as the agent progresses.
    """
    try:
        return StreamingResponse(
            AIRecoveryAgent.process_message_stream(req.message, req.session_id),
            media_type="text/event-stream"
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
