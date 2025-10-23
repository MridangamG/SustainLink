from __future__ import annotations

from datetime import datetime
from typing import Iterable

from bson import ObjectId
from motor.motor_asyncio import AsyncIOMotorDatabase

from ..schemas import OrganizationCreate, OrganizationInDB
from ..services.embedding import generate_embedding

COLLECTION_NAME = "organizations"


def _normalize_id(value: ObjectId | str) -> ObjectId:
    if isinstance(value, ObjectId):
        return value
    return ObjectId(value)


def _serialize_organization(document: dict) -> OrganizationInDB:
    document = document.copy()
    document["id"] = str(document.pop("_id"))
    return OrganizationInDB.model_validate(document)


async def create_organization(
    db: AsyncIOMotorDatabase, payload: OrganizationCreate
) -> OrganizationInDB:
    now = datetime.utcnow()
    # Use dummy embedding to avoid TensorFlow memory issues
    try:
        embedding = await generate_embedding(payload.description)
    except Exception as e:
        print(f"Warning: Failed to generate embedding, using dummy: {e}")
        embedding = [0.0] * 384  # Dummy 384-dimensional embedding
    
    data = payload.model_dump()
    data.update(
        {
            "embedding": embedding,
            "created_at": now,
            "updated_at": now,
        }
    )
    result = await db[COLLECTION_NAME].insert_one(data)
    data["_id"] = result.inserted_id
    return _serialize_organization(data)


async def get_organization(db: AsyncIOMotorDatabase, organization_id: str) -> OrganizationInDB | None:
    document = await db[COLLECTION_NAME].find_one({"_id": _normalize_id(organization_id)})
    if document is None:
        return None
    return _serialize_organization(document)


async def list_organizations(db: AsyncIOMotorDatabase) -> list[OrganizationInDB]:
    cursor = db[COLLECTION_NAME].find({})
    documents = await cursor.to_list(length=None)
    return [_serialize_organization(doc) for doc in documents]


async def count_organizations(db: AsyncIOMotorDatabase) -> int:
    return await db[COLLECTION_NAME].count_documents({})


async def replace_many(db: AsyncIOMotorDatabase, documents: Iterable[dict]) -> None:
    await db[COLLECTION_NAME].delete_many({})
    if documents:
        await db[COLLECTION_NAME].insert_many(list(documents))
