import logging
from typing import Any, Dict

logger = logging.getLogger(__name__)

class ContextBuilder:
    """
    Transforms retrieved Cognee memories into the exact context consumed by the LLM.
    Has no side effects and performs no memory writes.
    """
    
    @staticmethod
    def build_context(retrieved_memories: str, planner_decision: Dict[str, Any], conversation_history: str = "") -> str:
        """
        Merges memories, applies planner decisions, and formats the final context string for the LLM.
        """
        logger.info("ContextBuilder: Building LLM context from retrieved memories")
        
        context_parts = []
        
        if retrieved_memories and retrieved_memories != "No relevant memories found.":
            context_parts.append(f"Relevant Memories:\n{retrieved_memories}")
            
        if planner_decision.get("reason"):
            context_parts.append(f"Planner Context: {planner_decision.get('reason')}")
            
        final_context = "\n\n".join(context_parts)
        
        return final_context
