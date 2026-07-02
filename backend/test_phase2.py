import asyncio
import sys
import json
sys.path.append('backend')
from app.services.agent import AIRecoveryAgent
from app.utils.config import settings

async def main():
    print(f"Testing Phase 2 with provider: {settings.LLM_PROVIDER}")
    
    test_messages = [
        "I just drank 5 margaritas, what should I do to avoid a hangover?",
        "Remember that I am allergic to ibuprofen.",
        "What am I allergic to?"
    ]
    
    session_id = "test_user_123"
    
    for msg in test_messages:
        print(f"\n--- USER: {msg} ---")
        result = await AIRecoveryAgent.process_message(msg, session_id)
        
        print(f"\n--- DOUG ---")
        print(result["response"])
        
        print("\n--- METADATA ---")
        print(json.dumps(result["metadata"], indent=2))

if __name__ == "__main__":
    asyncio.run(main())
