from fastapi import APIRouter
from app.services.inspector_service import InspectorService
from app.services.timeline_service import TimelineService
from app.services.graph_service import GraphService
from app.services.recovery_engine import recovery_engine

router = APIRouter(prefix="/demo", tags=["Demo"])

@router.get("/state")
async def get_demo_state(session_id: str = "default_session"):
    """
    Judge Mode Dashboard Endpoint.
    Returns Graph, Timeline, Inspector, Score, Episode info in one big payload.
    """
    graph = await GraphService.get_graph(session_id)
    timeline = TimelineService.get_timeline(session_id)
    inspector = await InspectorService.get_inspector_state(session_id)
    episode = recovery_engine.episodes.get(session_id, {})
    
    return {
        "graph": graph,
        "timeline": timeline,
        "inspector": inspector,
        "episode": episode,
        "recovery_score": episode.get("recovery_score", 0),
        "status": "Judge Mode Active"
    }
    
@router.get("/metrics")
def get_metrics():
    """
    Metrics Dashboard endpoint.
    """
    return {
        "memory_count": 0, # Mock metrics
        "episode_count": len(recovery_engine.episodes),
        "average_recall_time_ms": 150,
        "average_confidence": 0.85,
        "graph_nodes": 4,
        "graph_edges": 3,
        "llm_latency_ms": 1200
    }
