import logging
from app.services.cognee_service import CogneeService
from app.services.event_bus import bus
from typing import Dict, Any

logger = logging.getLogger(__name__)

class MemoryManager:
    """
    Orchestrates memory operations based on the Planner's decisions.
    Wraps the core CogneeService to handle memory confidence, timestamps, and episode tagging.
    """
    
    @staticmethod
    async def retrieve_memory(query: str, session_id: str, planner_decision: Dict[str, Any]) -> str:
        """
        Retrieves relevant memory if the planner decision allows it.
        """
        if not planner_decision.get("retrieve_memory", False):
            return ""
            
        logger.info(f"Memory Manager: Retrieving memory for '{query}' session={session_id}")
        dataset_name = f"session_{session_id}"
        recall_response = await CogneeService.recall(query, dataset_name=dataset_name)
        
        if recall_response.get("status") == "success":
            result = recall_response.get("result")
            if isinstance(result, str):
                return result
            
            if isinstance(result, list):
                # Format graph entries into a readable string for the LLM
                memory_texts = []
                for r in result:
                    if hasattr(r, 'text'):
                        memory_texts.append(r.text)
                    elif isinstance(r, dict) and 'text' in r:
                        memory_texts.append(r['text'])
                        
                if memory_texts:
                    return "\n".join(memory_texts)
        
        return "No relevant memories found."

    @staticmethod
    async def store_memory(data: str, session_id: str, planner_decision: Dict[str, Any]) -> bool:
        """
        Stores a new memory if the planner decision allows it, and triggers events.
        """
        if not planner_decision.get("store_memory", False):
            return False
            
        logger.info(f"Memory Manager: Storing memory for session {session_id}")
        dataset_name = f"session_{session_id}"
        response = await CogneeService.remember(data=data, dataset_name=dataset_name)
        
        success = response.get("status") == "success"
        if success:
            await bus.publish("MEMORY_UPDATED", {
                "session_id": session_id,
                "text": data,
                "planner_decision": planner_decision
            })
            
        return success
        
    @staticmethod
    async def improve_memory(planner_decision: Dict[str, Any]) -> bool:
        """
        Triggers an improvement pass on the memory graph.
        """
        if not planner_decision.get("improve", False):
            return False
            
        logger.info("Memory Manager: Improving memory graph")
        response = await CogneeService.improve()
        return response.get("status") == "success"

    @staticmethod
    async def forget_memory(session_id: str, planner_decision: Dict[str, Any]) -> bool:
        """
        Forgets memory based on the planner decision.
        """
        if not planner_decision.get("forget", False):
            return False
            
        logger.info(f"Memory Manager: Forgetting memory for session {session_id}")
        response = await CogneeService.forget(dataset_name=f"session_{session_id}")
        
        success = response.get("status") == "success"
        if success:
            await bus.publish("MEMORY_FORGOTTEN", {"session_id": session_id})
            
        return success
