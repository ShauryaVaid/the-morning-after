import cognee
import logging
from typing import Any, Dict, Optional, Union
from uuid import UUID

logger = logging.getLogger(__name__)

class CogneeService:
    """
    Core wrapper around the local Cognee Python SDK for the Memory Engine.
    Handles memory ingestion, querying, enrichment, and pruning.
    """
    
    @staticmethod
    async def remember(data: Union[str, Any], dataset_name: str = "doug_memory") -> Dict:
        """
        Store data in memory. Ingests, chunks, extracts entities, and builds the knowledge graph.
        """
        logger.info(f"Remembering data into dataset: {dataset_name}")
        try:
            result = await cognee.remember(data, dataset_name=dataset_name)
            return {"status": "success", "result": result}
        except Exception as e:
            logger.error(f"Failed to remember data: {str(e)}")
            return {"status": "error", "error": str(e)}

    @staticmethod
    async def recall(query: str) -> Dict:
        """
        Query memory: Ask a question in natural language.
        Cognee picks the best retrieval strategy automatically.
        """
        logger.info(f"Recalling memory for query: {query}")
        try:
            result = await cognee.recall(query)
            return {"status": "success", "result": result}
        except Exception as e:
            logger.error(f"Failed to recall data: {str(e)}")
            return {"status": "error", "error": str(e)}

    @staticmethod
    async def improve() -> Dict:
        """
        Enrich existing memory: Runs enrichment passes on an already-built graph.
        """
        logger.info("Running memory improvement pass")
        try:
            result = await cognee.improve()
            return {"status": "success", "result": result}
        except Exception as e:
            logger.error(f"Failed to improve memory: {str(e)}")
            return {"status": "error", "error": str(e)}

    @staticmethod
    async def forget(dataset_name: Optional[str] = None, data_id: Optional[UUID] = None, everything: bool = False) -> Dict:
        """
        Remove memory: Delete a specific data item, an entire dataset, or everything.
        Note: The parameter is `dataset`, not `dataset_name` in cognee.forget.
        """
        logger.info(f"Forgetting memory. dataset={dataset_name}, data_id={data_id}, everything={everything}")
        try:
            result = await cognee.forget(dataset=dataset_name, data_id=data_id, everything=everything)
            return {"status": "success", "result": result}
        except Exception as e:
            logger.error(f"Failed to forget memory: {str(e)}")
            return {"status": "error", "error": str(e)}
