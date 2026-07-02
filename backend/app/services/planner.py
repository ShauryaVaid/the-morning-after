import logging
from typing import Dict, Any
from app.services.llm import LLMService

logger = logging.getLogger(__name__)

class RecoveryPlanner:
    """
    The Planner decides the necessary memory operations based on the intent and message.
    """
    
    @staticmethod
    def _get_prompt() -> str:
        import os
        base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        prompt_path = os.path.join(base_dir, "prompts", "planner_prompt.txt")
        with open(prompt_path, "r") as f:
            return f.read()

    @staticmethod
    async def create_plan(message: str, intent: str) -> Dict[str, Any]:
        """
        Returns a structured JSON plan indicating memory actions.
        """
        logger.info(f"Planner creating plan for intent: {intent}")
        prompt = f"User Message: {message}\nDetected Intent: {intent}"
        
        # Fallback Plan based on Intent
        fallback_plan = {
            "intent": intent,
            "retrieve_memory": True,
            "store_memory": intent != "general_conversation",
            "improve": False,
            "forget": False,
            "confidence": 0.95,
            "reason": f"Deterministic fallback for {intent}",
            "memory_type": "event",
            "response_type": "chat"
        }
        
        try:
            result = await LLMService.generate_json(prompt=prompt, system_instruction=RecoveryPlanner._get_prompt())
            # If the LLM returned a mock/fallback due to limit, we prefer our deterministic one.
            if result.get("message") == "Mock JSON fallback due to rate limit.":
                return fallback_plan
            return {**fallback_plan, **result}
        except Exception:
            return fallback_plan
