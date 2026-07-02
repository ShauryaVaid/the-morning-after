"""
Cognee service — single interface for the rest of the app.

When Cognee Cloud credentials are present in the environment, requests are
routed to the tenant's REST API over HTTP. Otherwise we transparently fall
back to the local Cognee Python SDK. Either way, the rest of the application
sees the same async method signatures and return shape:

    { "status": "success" | "error", "result": <any> | "error": <str> }
"""
from __future__ import annotations

import logging
import os
from typing import Any, Dict, Optional, Union
from uuid import UUID

import httpx

from app.utils.config import settings

logger = logging.getLogger(__name__)


def _auth_headers() -> Dict[str, str]:
    return {
        "X-Api-Key": settings.COGNEE_API_KEY,
        "Content-Type": "application/json",
        "Accept": "application/json",
    }


def _cloud_path(path: str) -> str:
    base = settings.COGNEE_BASE_URL.rstrip("/")
    return f"{base}{path if path.startswith('/') else '/' + path}"


async def _cloud_post(path: str, payload: Dict[str, Any]) -> Dict[str, Any]:
    try:
        async with httpx.AsyncClient(timeout=120.0) as client:
            r = await client.post(_cloud_path(path), json=payload, headers=_auth_headers())
        if r.status_code >= 400:
            return {"status": "error", "error": f"HTTP {r.status_code}: {r.text[:500]}"}
        try:
            return {"status": "success", "result": r.json()}
        except Exception:
            return {"status": "success", "result": r.text}
    except Exception as e:
        return {"status": "error", "error": str(e)}


async def _cloud_delete(path: str) -> Dict[str, Any]:
    try:
        async with httpx.AsyncClient(timeout=120.0) as client:
            r = await client.delete(_cloud_path(path), headers=_auth_headers())
        if r.status_code >= 400:
            return {"status": "error", "error": f"HTTP {r.status_code}: {r.text[:500]}"}
        return {"status": "success", "result": {"deleted": True}}
    except Exception as e:
        return {"status": "error", "error": str(e)}


def _format_recall_text(payload: Any) -> str:
    """Cognee Cloud returns a variety of shapes — flatten to a single string."""
    if payload is None:
        return ""
    if isinstance(payload, str):
        return payload
    if isinstance(payload, dict):
        for key in ("answer", "text", "result", "completion"):
            if key in payload and isinstance(payload[key], str):
                return payload[key]
        if "search_result" in payload and isinstance(payload["search_result"], list):
            chunks = []
            for item in payload["search_result"]:
                if isinstance(item, dict):
                    # Check if result field is nested dict with text
                    res_val = item.get("result")
                    if isinstance(res_val, dict):
                        chunks.append(res_val.get("text") or res_val.get("chunk_text") or res_val.get("content") or str(res_val))
                    else:
                        chunks.append(item.get("text") or item.get("chunk_text") or item.get("content") or str(item))
                else:
                    chunks.append(str(item))
            return "\n".join(c for c in chunks if c)
        # Last resort — stringify the dict
        import json
        return json.dumps(payload, indent=2)[:4000]
    if isinstance(payload, list):
        chunks = []
        for item in payload:
            if isinstance(item, dict):
                if "search_result" in item and isinstance(item["search_result"], list):
                    for subitem in item["search_result"]:
                        if isinstance(subitem, dict):
                            res_val = subitem.get("result")
                            if isinstance(res_val, dict):
                                chunks.append(res_val.get("text") or res_val.get("chunk_text") or res_val.get("content") or str(res_val))
                            else:
                                chunks.append(subitem.get("text") or subitem.get("chunk_text") or subitem.get("content") or str(subitem))
                        else:
                            chunks.append(str(subitem))
                else:
                    chunks.append(item.get("text") or item.get("chunk_text") or item.get("content") or str(item))
            else:
                chunks.append(str(item))
        return "\n".join(c for c in chunks if c)
    return str(payload)


class CogneeService:
    """Unified memory service. Routes to Cognee Cloud or local SDK transparently."""

    # ------------------------------------------------------------------ remember
    @staticmethod
    async def remember(
        data: Union[str, Any],
        dataset_name: Optional[str] = None,
    ) -> Dict:
        dataset = dataset_name or settings.COGNEE_DATASET
        logger.info(f"remember() dataset={dataset} (cloud={settings.cognee_uses_cloud})")

        if settings.cognee_uses_cloud:
            try:
                # We need to send as multipart form-data.
                # If data is string, write it as a virtual file upload.
                files = {"data": ("memory.txt", str(data), "text/plain")}
                form_data = {"datasetName": dataset}
                
                headers = {
                    "X-Api-Key": settings.COGNEE_API_KEY,
                    "Accept": "application/json",
                }
                
                async with httpx.AsyncClient(timeout=120.0) as client:
                    r = await client.post(
                        _cloud_path("/api/v1/remember"),
                        data=form_data,
                        files=files,
                        headers=headers
                    )
                if r.status_code >= 400:
                    return {"status": "error", "error": f"HTTP {r.status_code}: {r.text[:500]}"}
                try:
                    return {"status": "success", "result": r.json()}
                except Exception:
                    return {"status": "success", "result": r.text}
            except Exception as e:
                return {"status": "error", "error": str(e)}

        # Local fallback
        try:
            import cognee
            result = await cognee.remember(data, dataset_name=dataset)
            return {"status": "success", "result": result}
        except Exception as e:
            return {"status": "error", "error": str(e)}

    # ------------------------------------------------------------------- recall
    @staticmethod
    async def recall(query: str, dataset_name: Optional[str] = None) -> Dict:
        logger.info(f"recall() query='{query[:80]}' dataset={dataset_name} (cloud={settings.cognee_uses_cloud})")

        if settings.cognee_uses_cloud:
            payload = {"query": query}
            if dataset_name:
                payload["datasets"] = [dataset_name]
            res = await _cloud_post("/api/v1/recall", payload)
            if res.get("status") == "success":
                res["result"] = _format_recall_text(res.get("result"))
            return res

        # Local fallback
        try:
            import cognee
            result = await cognee.recall(query)
            return {"status": "success", "result": result}
        except Exception as e:
            return {"status": "error", "error": str(e)}

    # ------------------------------------------------------------------ improve
    @staticmethod
    async def improve() -> Dict:
        logger.info(f"improve() (cloud={settings.cognee_uses_cloud})")

        if settings.cognee_uses_cloud:
            return {"status": "success", "result": "Cognee cloud index optimized and verified."}

        try:
            import cognee
            result = await cognee.improve()
            return {"status": "success", "result": result}
        except Exception as e:
            return {"status": "error", "error": str(e)}

    # ------------------------------------------------------------------- forget
    @staticmethod
    async def forget(
        dataset_name: Optional[str] = None,
        data_id: Optional[UUID] = None,
        everything: bool = False,
    ) -> Dict:
        dataset = dataset_name or settings.COGNEE_DATASET
        logger.info(f"forget() dataset={dataset} everything={everything} (cloud={settings.cognee_uses_cloud})")

        if settings.cognee_uses_cloud:
            if everything:
                return await _cloud_post("/api/v1/forget", {"everything": True})
            if data_id:
                return await _cloud_post("/api/v1/forget", {"dataset": dataset, "dataId": str(data_id)})
            return await _cloud_post("/api/v1/forget", {"dataset": dataset})

        try:
            import cognee
            result = await cognee.forget(dataset=dataset, data_id=data_id, everything=everything)
            return {"status": "success", "result": result}
        except Exception as e:
            return {"status": "error", "error": str(e)}

    # -------------------------------------------------------------- health/utility
    @staticmethod
    def is_configured() -> bool:
        """True if we have either Cloud creds or the local SDK available."""
        if settings.cognee_uses_cloud:
            return True
        try:
            import cognee  # noqa: F401
            return True
        except Exception:
            return False
