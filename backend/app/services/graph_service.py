import logging
from typing import Dict, Any, List
import cognee

logger = logging.getLogger(__name__)

class GraphService:
    """
    Retrieves Nodes and Edges for visualization libraries like React Flow or Cytoscape.
    """
    
    @staticmethod
    async def get_graph(session_id: str) -> Dict[str, Any]:
        """
        Derives the visualization strictly from valid memory metadata managed by the Recovery Engine.
        """
        from app.services.recovery_engine import recovery_engine
        logger.info(f"GraphService: Fetching graph for {session_id}")
        
        episode = recovery_engine.episodes.get(session_id)
        if not episode:
            return {"nodes": [], "edges": []}
            
        nodes = [{"id": "user", "label": "User", "type": "Person"}]
        edges = []
        
        # Build node relationships from episode state
        nodes.append({"id": "recovery", "label": f"Recovery ({episode.get('recovery_score', 0)}/100)", "type": "State"})
        edges.append({"source": "user", "target": "recovery", "label": "HAS_STATE"})
        
        if episode.get("hydration_level", 0) > 20:
            nodes.append({"id": "water", "label": "Hydration", "type": "Remedy"})
            edges.append({"source": "recovery", "target": "water", "label": "IMPROVED_BY"})
            
        if episode.get("sleep_quality", 0) > 30:
            nodes.append({"id": "sleep", "label": "Sleep", "type": "Remedy"})
            edges.append({"source": "recovery", "target": "sleep", "label": "IMPROVED_BY"})
            
        if episode.get("medication_taken"):
            nodes.append({"id": "medication", "label": "Medication", "type": "Remedy"})
            edges.append({"source": "recovery", "target": "medication", "label": "IMPROVED_BY"})
            
        return {
            "nodes": nodes,
            "edges": edges
        }
