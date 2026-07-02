import logging
from typing import Dict, Any
from app.services.intent import IntentEngine
from app.services.planner import RecoveryPlanner
from app.services.memory_manager import MemoryManager
from app.services.llm import LLMService
from app.services.recovery_engine import recovery_engine
from app.services.event_bus import bus

logger = logging.getLogger(__name__)

class AIRecoveryAgent:
    """
    The central intelligence orchestrator.
    Routes the message through Intent -> Planner -> Memory -> LLM.
    """
    
    @staticmethod
    def _get_prompt() -> str:
        import os
        base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        prompt_path = os.path.join(base_dir, "prompts", "system_prompt.txt")
        with open(prompt_path, "r") as f:
            return f.read()

    @staticmethod
    async def process_message_stream(message: str, session_id: str):
        """
        Streaming pipeline for processing an incoming chat message and yielding SSE events.
        """
        import json
        from app.services.context_builder import ContextBuilder
        logger.info(f"Agent streaming message for session {session_id}")
        
        def format_sse(event_type: str, data: Any) -> str:
            return f"data: {json.dumps({'type': event_type, 'data': data})}\n\n"

        # 1. Intent Detection
        yield format_sse("status", "Detecting Intent...")
        intent = await IntentEngine.detect_intent(message)
        logger.info(f"Detected intent: {intent}")
        yield format_sse("intent", intent)
        
        # 2. Planning
        yield format_sse("status", "Formulating Plan...")
        plan = await RecoveryPlanner.create_plan(message, intent)
        logger.info(f"Generated plan: {plan}")
        yield format_sse("plan", plan)
        
        # 3. Memory Retrieval
        yield format_sse("status", "Querying Memory Graph...")
        retrieved_memories = await MemoryManager.retrieve_memory(query=message, session_id=session_id, planner_decision=plan)
        if retrieved_memories and retrieved_memories != "No relevant memories found.":
            yield format_sse("memory_retrieved", retrieved_memories)
            
        # 4. Context Building
        llm_context = ContextBuilder.build_context(retrieved_memories, plan)
        
        # Get Current Recovery Score
        episode = recovery_engine.get_or_create_episode(session_id)
        score = episode.get("recovery_score", 0)
        yield format_sse("recovery_score", score)
        
        # 5. LLM Generation
        yield format_sse("status", "Generating Response...")
        raw_prompt = AIRecoveryAgent._get_prompt()
        system_instruction = raw_prompt.replace("{memory_context}", llm_context).replace("{recovery_score}", str(score))
        
        response_text = ""
        # Stream the LLM response
        async for chunk in LLMService.generate_completion_stream(prompt=message, system_instruction=system_instruction):
            response_text += chunk
            yield format_sse("chunk", chunk)
        
        # Explainability feature for the demo
        explainability = ""
        if retrieved_memories and retrieved_memories != "No relevant memories found.":
            explainability = f"\n\n[DOUG'S BRAIN: I advised this because you previously told me: '{retrieved_memories}'. Your current recovery score is {score}/100.]"
            response_text += explainability
            yield format_sse("chunk", explainability)
            
        metadata = {
            "intent": intent,
            "plan": plan,
            "memory_context_used": bool(retrieved_memories and retrieved_memories != "No relevant memories found."),
            "recovery_score": score,
            "explainability": explainability
        }
        
        # 6. Memory Storage & Updates
        await MemoryManager.store_memory(data=message, session_id=session_id, planner_decision=plan)
        await MemoryManager.improve_memory(planner_decision=plan)
        await MemoryManager.forget_memory(session_id=session_id, planner_decision=plan)
        
        # 7. Publish Pipeline Event
        await bus.publish("CHAT_PROCESSED", {
            "session_id": session_id,
            "message": message,
            "response": response_text,
            "metadata": metadata
        })
        
        yield format_sse("done", {"metadata": metadata})

    @staticmethod
    async def process_message(message: str, session_id: str) -> Dict[str, Any]:
        """
        Main pipeline for processing an incoming chat message.
        """
        from app.services.context_builder import ContextBuilder
        logger.info(f"Agent processing message for session {session_id}")
        
        # 1. Intent Detection
        intent = await IntentEngine.detect_intent(message)
        logger.info(f"Detected intent: {intent}")
        
        # 2. Planning
        plan = await RecoveryPlanner.create_plan(message, intent)
        logger.info(f"Generated plan: {plan}")
        
        # 3. Memory Retrieval
        retrieved_memories = await MemoryManager.retrieve_memory(query=message, session_id=session_id, planner_decision=plan)
        
        # 4. Context Building
        llm_context = ContextBuilder.build_context(retrieved_memories, plan)
        
        # Get Current Recovery Score
        episode = recovery_engine.get_or_create_episode(session_id)
        score = episode.get("recovery_score", 0)
        
        # 5. LLM Generation
        raw_prompt = AIRecoveryAgent._get_prompt()
        system_instruction = raw_prompt.replace("{memory_context}", llm_context).replace("{recovery_score}", str(score))
        
        response_text = await LLMService.generate_completion(prompt=message, system_instruction=system_instruction)
        
        # Explainability feature for the demo
        explainability = ""
        if retrieved_memories and retrieved_memories != "No relevant memories found.":
            explainability = f"\n\n[DOUG'S BRAIN: I advised this because you previously told me: '{retrieved_memories}'. Your current recovery score is {score}/100.]"
            response_text += explainability
            
        metadata = {
            "intent": intent,
            "plan": plan,
            "memory_context_used": bool(retrieved_memories and retrieved_memories != "No relevant memories found."),
            "recovery_score": score,
            "explainability": explainability
        }
        
        # 6. Memory Storage & Updates
        await MemoryManager.store_memory(data=message, session_id=session_id, planner_decision=plan)
        await MemoryManager.improve_memory(planner_decision=plan)
        await MemoryManager.forget_memory(session_id=session_id, planner_decision=plan)
        
        # 7. Publish Pipeline Event
        await bus.publish("CHAT_PROCESSED", {
            "session_id": session_id,
            "message": message,
            "response": response_text,
            "metadata": metadata
        })
        
        return {
            "response": response_text,
            "metadata": metadata
        }
