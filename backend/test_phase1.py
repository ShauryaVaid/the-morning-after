import asyncio
import sys
sys.path.append('backend')
from app.services.cognee_service import CogneeService

async def main():
    print("Remembering...")
    res1 = await CogneeService.remember("My name is Doug", "milestone_test")
    print(res1)
    
    print("Recalling...")
    res2 = await CogneeService.recall("What is my name?")
    print(res2)
    
    print("Forgetting...")
    res3 = await CogneeService.forget(dataset_name="milestone_test")
    print(res3)

if __name__ == "__main__":
    asyncio.run(main())
