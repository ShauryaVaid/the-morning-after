import asyncio
import sys
import json
sys.path.append('backend')
from app.services.agent import AIRecoveryAgent
from app.services.recovery_engine import recovery_engine

async def main():
    print("Testing Phase 3: Event Bus & Recovery Score Adaptation\n")
    
    session_id = "demo_phase3_user"
    
    # Message 1: Very dehydrated
    msg1 = "I just woke up and I'm feeling awful. I drank a lot yesterday."
    print(f"--- USER: {msg1} ---")
    res1 = await AIRecoveryAgent.process_message(msg1, session_id)
    print(f"--- DOUG (Score: {res1['metadata']['recovery_score']}) ---")
    print(res1["response"])
    print("\n")
    
    # Message 2: Hydrating
    msg2 = "Okay, I just chugged two massive glasses of water and took some ibuprofen."
    print(f"--- USER: {msg2} ---")
    res2 = await AIRecoveryAgent.process_message(msg2, session_id)
    
    # Wait a tiny bit for the Event Bus to process async callbacks
    await asyncio.sleep(1)
    
    episode = recovery_engine.get_or_create_episode(session_id)
    
    print(f"--- DOUG (New Score: {episode['recovery_score']}) ---")
    print(res2["response"])
    print("\n--- METADATA ---")
    print(json.dumps(episode, indent=2))

if __name__ == "__main__":
    asyncio.run(main())
