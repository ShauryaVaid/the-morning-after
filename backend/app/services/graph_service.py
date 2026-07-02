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

        nodes: list = [{"id": "user", "label": "You", "type": "Person"}]
        edges: list = []

        score = episode.get("recovery_score", 0)
        nodes.append({"id": "recovery", "label": f"Recovery ({score}/100)", "type": "State"})
        edges.append({"source": "user", "target": "recovery", "label": "HAS_STATE"})

        # Add nodes/edges for every timeline "Memory Stored" event
        for i, ev in enumerate(episode.get("timeline", [])):
            if ev.get("event") != "Memory Stored":
                continue
            details = str(ev.get("details", ""))
            short = details.replace("Stored memory context for: '", "").rstrip("'...")
            label = short[:32] + ("…" if len(short) > 32 else "")
            node_id = f"mem_{i}"
            nodes.append({"id": node_id, "label": label or f"Memory #{i+1}", "type": "Memory"})
            edges.append({"source": "user", "target": node_id, "label": "REMEMBERS"})

        if episode.get("hydration_level", 0) > 20:
            nodes.append({"id": "water", "label": "Hydration", "type": "Remedy"})
            edges.append({"source": "user", "target": "water", "label": "DRANK"})

        if episode.get("sleep_quality", 0) > 30:
            nodes.append({"id": "sleep", "label": "Sleep", "type": "Remedy"})
            edges.append({"source": "user", "target": "sleep", "label": "SLEPT"})

        if episode.get("medication_taken"):
            nodes.append({"id": "medication", "label": "Medication", "type": "Remedy"})
            edges.append({"source": "user", "target": "medication", "label": "TOOK"})

        if episode.get("symptoms"):
            for j, s in enumerate(episode["symptoms"][:5]):
                sid = f"sym_{j}"
                nodes.append({"id": sid, "label": s[:24], "type": "Symptom"})
                edges.append({"source": "user", "target": sid, "label": "FEELS"})

        return {"nodes": nodes, "edges": edges}
