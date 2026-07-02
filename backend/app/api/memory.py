from fastapi import APIRouter
from app.services.inspector_service import InspectorService
from app.services.timeline_service import TimelineService
from app.services.graph_service import GraphService
from app.services.cognee_service import CogneeService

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

@router.post("/improve")
async def post_improve():
    return await CogneeService.improve()

@router.post("/forget")
async def post_forget(session_id: str = "default_session"):
    # Delete dataset in Cognee
    res = await CogneeService.forget(dataset_name=f"session_{session_id}")
    # Reset local recovery engine state for this session
    from app.services.recovery_engine import recovery_engine
    if session_id in recovery_engine.episodes:
        del recovery_engine.episodes[session_id]
    return res
