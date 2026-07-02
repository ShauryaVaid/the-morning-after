import logging
import asyncio
from typing import Callable, Dict, List, Any

logger = logging.getLogger(__name__)

class EventBus:
    """
    A simple async in-memory Pub/Sub event bus.
    Decouples Chat from Memory Updates, Timeline, and Recovery Score logic.
    """
    def __init__(self):
        self.subscribers: Dict[str, List[Callable]] = {}

    def subscribe(self, event_type: str, callback: Callable):
        if event_type not in self.subscribers:
            self.subscribers[event_type] = []
        self.subscribers[event_type].append(callback)

    async def publish(self, event_type: str, data: Any):
        logger.info(f"EventBus: Publishing event '{event_type}'")
        if event_type in self.subscribers:
            for callback in self.subscribers[event_type]:
                try:
                    # Fire and forget / background task for the callback
                    asyncio.create_task(callback(data))
                except Exception as e:
                    logger.error(f"Error in EventBus callback for {event_type}: {e}")

# Global singleton instance
bus = EventBus()
