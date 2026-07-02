import logging
import uuid
from typing import Dict, Any, Optional
from datetime import datetime
from app.services.event_bus import bus

logger = logging.getLogger(__name__)

class RecoveryEngine:
    """
    Manages the user's recovery state, calculates recovery scores, and tracks episodes.
    Listens to the EventBus for updates.
    """
    
    def __init__(self):
        # In-memory mock database for the hackathon
        # In Phase 5, this maps to SQLite/PostgreSQL
        self.episodes: Dict[str, Dict[str, Any]] = {}
        
        # Subscribe to relevant events
        bus.subscribe("CHAT_PROCESSED", self.handle_chat_processed)
        bus.subscribe("MEMORY_UPDATED", self.handle_memory_updated)
        
    def append_timeline_event(self, session_id: str, event: str, details: str):
        episode = self.get_or_create_episode(session_id)
        episode["timeline"].append({
            "timestamp": datetime.now().isoformat(),
            "event": event,
            "details": details
        })

    async def handle_memory_updated(self, data: Dict[str, Any]):
        session_id = data.get("session_id")
        text = data.get("text")
        if session_id:
            self.append_timeline_event(session_id, "Memory Stored", f"Stored memory context for: '{text[:30]}...'")

    async def handle_chat_processed(self, data: Dict[str, Any]):
        """
        Reacts to new chat messages to update state. E.g., if user mentions water, boost hydration.
        """
        session_id = data.get("session_id")
        text = data.get("message", "").lower()
        metadata = data.get("metadata", {})
        intent = metadata.get("intent", "general_conversation")
        
        if not session_id:
            return
            
        episode = self.get_or_create_episode(session_id)
        self.append_timeline_event(session_id, "Intent Detected", f"Intent classified as: {intent}")
        
        # Super simple rule-based state tracking for the demo
        if "water" in text or "hydrate" in text or intent == "hydration_logging":
            episode["hydration_level"] = min(100, episode["hydration_level"] + 20)
            logger.info(f"Hydration boosted for session {session_id}")
            self.append_timeline_event(session_id, "State Update", f"Hydration level increased to {episode['hydration_level']}%")
            
        if "sleep" in text or "nap" in text or intent == "sleep_logging":
            episode["sleep_quality"] = min(100, episode["sleep_quality"] + 30)
            logger.info(f"Sleep boosted for session {session_id}")
            self.append_timeline_event(session_id, "State Update", f"Sleep quality increased to {episode['sleep_quality']}%")
            
        if "ibuprofen" in text or "advil" in text or "tylenol" in text or intent == "medication_logging":
            episode["medication_taken"] = True
            logger.info(f"Medication noted for session {session_id}")
            self.append_timeline_event(session_id, "State Update", "Medication consumed.")
            
        # Recalculate score
        old_score = episode.get("recovery_score", 0)
        new_score = self._calculate_score(episode)
        if new_score != old_score:
            self.append_timeline_event(session_id, "Score Update", f"Recovery score changed from {old_score} to {new_score}")
            if "score_history" not in episode:
                episode["score_history"] = [old_score]
            episode["score_history"].append(new_score)
        
        # Publish update
        await bus.publish("RECOVERY_SCORE_UPDATED", {
            "session_id": session_id,
            "score": episode["recovery_score"]
        })

    def get_or_create_episode(self, session_id: str) -> Dict[str, Any]:
        if session_id not in self.episodes:
            self.episodes[session_id] = {
                "episode_id": str(uuid.uuid4()),
                "status": "open",
                "hydration_level": 20, # Start low (dehydrated)
                "sleep_quality": 30,   # Start low (bad sleep)
                "medication_taken": False,
                "symptoms": [],
                "recovery_score": 25,  # 0-100
                "score_history": [25],
                "timeline": [{
                    "timestamp": datetime.now().isoformat(),
                    "event": "Session Started",
                    "details": "Initialized recovery tracking session."
                }],
                "created_at": datetime.now().isoformat()
            }
        return self.episodes[session_id]

    def _calculate_score(self, episode: Dict[str, Any]):
        """
        Calculates a 0-100 recovery score.
        """
        score = 0
        score += episode["hydration_level"] * 0.4
        score += episode["sleep_quality"] * 0.4
        if episode["medication_taken"]:
            score += 20
            
        episode["recovery_score"] = min(100, int(score))
        return episode["recovery_score"]

# Singleton instance
recovery_engine = RecoveryEngine()
