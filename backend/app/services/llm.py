import google.generativeai as genai
from app.utils.config import settings
import logging
import json

logger = logging.getLogger(__name__)

# Configure Gemini
if settings.LLM_PROVIDER == "gemini" and settings.LLM_API_KEY:
    genai.configure(api_key=settings.LLM_API_KEY)
    
class LLMService:
    """
    Language Model Service Wrapper.
    Currently uses Gemini, but designed to easily swap to GPT-4.1 or Claude.
    """
    
    @staticmethod
    def _get_model():
        model_name = settings.LLM_MODEL.replace("gemini/", "") if "gemini/" in settings.LLM_MODEL else "gemini-1.5-flash"
        return genai.GenerativeModel(model_name)

    @staticmethod
    def _deterministic_fallback(prompt: str) -> str:
        lower_prompt = prompt.lower()
        if any(word in lower_prompt for word in ["water", "drink", "hydration"]):
            return "Got it. I've logged your hydration. Make sure you keep drinking water to help with the recovery."
        elif any(word in lower_prompt for word in ["sleep", "nap", "woke", "rest"]):
            return "Noted. Rest is one of the most important factors for your recovery right now. Try to get some more sleep if you can."
        elif any(word in lower_prompt for word in ["pill", "tylenol", "advil", "ibuprofen", "medication", "took"]):
            return "I've recorded that you took your medication. Let me know if your symptoms improve in a bit."
        elif any(word in lower_prompt for word in ["eat", "food", "breakfast", "lunch", "dinner"]):
            return "Eating something light is a good idea. Take it easy on your stomach and avoid anything too heavy."
        elif any(word in lower_prompt for word in ["headache", "pain", "hurt", "nausea", "sick", "hangover"]):
            return "I'm sorry you're feeling that way. I've updated your recovery status. Please make sure to stay hydrated and rest."
        else:
            return "I'm tracking your progress. Just let me know what you're doing, and I'll keep your recovery updated."

    @staticmethod
    async def generate_completion(prompt: str, system_instruction: str = None) -> str:
        """
        Generates a standard text completion.
        """
        logger.info("Generating LLM completion")
        try:
            model = LLMService._get_model()
            # If system instructions are needed, Gemini supports them via GenerationConfig or passing them in the prompt for older models.
            # For simplicity, we prepend system instruction if provided.
            final_prompt = f"System: {system_instruction}\n\nUser: {prompt}" if system_instruction else prompt
            
            response = model.generate_content(final_prompt)
            return response.text
        except Exception as e:
            logger.error(f"LLM Error: {str(e)}")
            return LLMService._deterministic_fallback(prompt)

    @staticmethod
    async def generate_completion_stream(prompt: str, system_instruction: str = None):
        """
        Generates a streaming text completion.
        """
        logger.info("Generating Streaming LLM completion")
        try:
            model = LLMService._get_model()
            final_prompt = f"System: {system_instruction}\n\nUser: {prompt}" if system_instruction else prompt
            
            response = model.generate_content(final_prompt, stream=True)
            for chunk in response:
                yield chunk.text
        except Exception as e:
            logger.error(f"LLM Streaming Error: {str(e)}")
            mock_message = LLMService._deterministic_fallback(prompt)
            words = mock_message.split(" ")
            for word in words:
                import asyncio
                await asyncio.sleep(0.05)
                yield word + " "

    @staticmethod
    async def generate_json(prompt: str, system_instruction: str = None) -> dict:
        """
        Generates a JSON structured response.
        """
        logger.info("Generating LLM JSON completion")
        try:
            model = genai.GenerativeModel(
                model_name=settings.LLM_MODEL.replace("gemini/", "") if "gemini/" in settings.LLM_MODEL else "gemini-1.5-flash",
                generation_config={"response_mime_type": "application/json"}
            )
            final_prompt = f"System: {system_instruction}\n\nUser: {prompt}" if system_instruction else prompt
            
            response = model.generate_content(final_prompt)
            return json.loads(response.text)
        except Exception as e:
            logger.error(f"LLM JSON Error: {str(e)}")
            return {"intent": "general_conversation", "retrieve_memory": True, "store_memory": False, "response_type": "chat", "message": "Mock JSON fallback due to rate limit."}
