import logging
from typing import Dict, Any, List
from app.services.recovery_engine import recovery_engine

logger = logging.getLogger(__name__)

class TimelineService:
    """
    Builds a chronological timeline of the user's recovery episode.
    """
    
    @staticmethod
    def get_timeline(session_id: str) -> List[Dict[str, Any]]:
        """
        Returns chronological events of the recovery session.
        """
        episode = recovery_engine.episodes.get(session_id)
        if not episode:
            return []
            
        return episode.get("timeline", [])
