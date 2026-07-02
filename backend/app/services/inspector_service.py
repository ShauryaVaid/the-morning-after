from typing import Dict, Any, List
import logging
import cognee

logger = logging.getLogger(__name__)

class InspectorService:
    """
    Exposes raw memory inspection for the frontend to display what Doug is currently thinking.
    """
    
    @staticmethod
    async def get_inspector_state(session_id: str) -> Dict[str, Any]:
        """
        Retrieves the memory dataset details and raw stored memories from telemetry.
        """
        from app.services.recovery_engine import recovery_engine
        logger.info(f"InspectorService: Fetching state for {session_id}")
        dataset_name = f"session_{session_id}"
        
        episode = recovery_engine.episodes.get(session_id)
        if not episode:
            return {"dataset": dataset_name, "total_memories": 0, "confidence": "None", "memories": []}
            
        memories = []
        for event in episode.get("timeline", []):
            if event.get("event") == "Memory Stored":
                raw = str(event.get("details", ""))
                content = raw.replace("Stored memory context for: '", "").rstrip("'...")
                memories.append({
                    "id": str(event.get("timestamp", "")),
                    "content": content,
                    "type": "Knowledge Graph",
                    "confidence": "0.95",
                    "created": str(event.get("timestamp", "")),
                    "details": content,
                    "tag": "memory",
                })
        
        return {
            "dataset": dataset_name,
            "total_memories": len(memories),
            "confidence": "High", 
            "expiration_policy": "Session-bound (Temporary) / Global (Permanent)",
            "memories": memories
        }
