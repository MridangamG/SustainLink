from __future__ import annotations

import asyncio
from typing import Iterable

from sentence_transformers import SentenceTransformer

from ..config import get_settings

_model: SentenceTransformer | None = None


def _get_model() -> SentenceTransformer:
    global _model
    if _model is None:
        settings = get_settings()
        _model = SentenceTransformer(settings.embedding_model_name)
    return _model


async def generate_embedding(text: str) -> list[float]:
    loop = asyncio.get_running_loop()
    model = _get_model()
    vector = await loop.run_in_executor(None, model.encode, text)
    return vector.tolist()


async def generate_embeddings_batch(texts: Iterable[str]) -> list[list[float]]:
    loop = asyncio.get_running_loop()
    model = _get_model()
    vectors = await loop.run_in_executor(None, model.encode, list(texts))
    return [vec.tolist() for vec in vectors]
