import asyncio
import os
import cognee

async def remember_data(data, dataset_name="default_dataset"):
    """
    Store data in memory. Ingests, chunks, extracts entities, and builds the knowledge graph.
    Replaces the legacy add() + cognify() + memify() workflow.
    """
    print(f"Remembering data into dataset: {dataset_name}...")
    # .remember() takes the data and processes it end-to-end
    result = await cognee.remember(data, dataset_name=dataset_name)
    return result

async def recall_data(query):
    """
    Query memory: Ask a question in natural language.
    """
    print(f"Recalling data for query: '{query}'...")
    result = await cognee.recall(query)
    return result

async def improve_memory():
    """
    Enrich existing memory: Runs enrichment passes on an already-built graph.
    """
    print("Improving memory graph...")
    result = await cognee.improve()
    return result

async def forget_memory(dataset_name="default_dataset"):
    """
    Remove memory: Delete a specific data item, an entire dataset, or everything.
    """
    print(f"Forgetting memory for dataset: {dataset_name}...")
    result = await cognee.forget(dataset=dataset_name)
    return result

# ==========================================
# Legacy / Lower-Level Operations
# ==========================================

async def add_data(data, dataset_name="default_dataset"):
    """
    [Legacy] First bring data into Cognee.
    """
    print(f"Adding data to dataset: {dataset_name}...")
    result = await cognee.add(data, dataset_name=dataset_name)
    return result

async def cognify_data(dataset_name="default_dataset"):
    """
    [Legacy] Transform ingested data into a knowledge graph.
    Builds chunks, embeddings, summaries, nodes, and edges.
    """
    print(f"Cognifying dataset: {dataset_name}...")
    result = await cognee.cognify(dataset_name=dataset_name)
    return result

async def search_data(query):
    """
    [Legacy] Query embeddings or graph structures built by Cognify.
    """
    print(f"Searching data for query: '{query}'...")
    result = await cognee.search(query)
    return result

async def memify_data():
    """
    [Legacy] Enrich your graph with derived facts after cognify.
    """
    print("Memifying graph...")
    result = await cognee.memify()
    return result

async def main():
    # Example usage
    # Ensure you have set LLM_API_KEY and other required environment variables
    
    sample_text = "Cognee is an AI memory framework that builds knowledge graphs."
    
    print("--- High Level Operations ---")
    await remember_data(sample_text, dataset_name="test_dataset")
    
    recall_result = await recall_data("What is Cognee?")
    print("Recall result:", recall_result)
    
    # Clean up
    await forget_memory("test_dataset")

if __name__ == "__main__":
    asyncio.run(main())
