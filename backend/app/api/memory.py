from fastapi import APIRouter
from app.services.inspector_service import InspectorService
from app.services.timeline_service import TimelineService
from app.services.graph_service import GraphService

router = APIRouter(prefix="/memory", tags=["Memory Features"])

@router.get("/inspector")
async def get_inspector(session_id: str = "default_session"):
    return await InspectorService.get_inspector_state(session_id)

@router.get("/timeline")
def get_timeline(session_id: str = "default_session"):
    return {"timeline": TimelineService.get_timeline(session_id)}

@router.get("/graph")
async def get_graph(session_id: str = "default_session"):
    return await GraphService.get_graph(session_id)
