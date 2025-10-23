from __future__ import annotations

from datetime import datetime
from typing import Iterable

from bson import ObjectId
from motor.motor_asyncio import AsyncIOMotorDatabase

from ..schemas import PartnershipCreate, PartnershipInDB

COLLECTION_NAME = "partnerships"


def _normalize_id(value: ObjectId | str) -> ObjectId:
    if isinstance(value, ObjectId):
        return value
    return ObjectId(value)


def _serialize(document: dict) -> PartnershipInDB:
    payload = document.copy()
    payload["id"] = str(payload.pop("_id"))
    return PartnershipInDB.model_validate(payload)


async def create_partnership(db: AsyncIOMotorDatabase, payload: PartnershipCreate) -> PartnershipInDB:
    data = payload.model_dump()
    data.setdefault("verified", False)
    data.setdefault("created_at", datetime.utcnow())
    result = await db[COLLECTION_NAME].insert_one(data)
    data["_id"] = result.inserted_id
    return _serialize(data)


async def list_partnerships(db: AsyncIOMotorDatabase) -> list[PartnershipInDB]:
    cursor = db[COLLECTION_NAME].find({})
    docs = await cursor.to_list(length=None)
    return [_serialize(doc) for doc in docs]


async def get_partnership(db: AsyncIOMotorDatabase, partnership_id: str) -> PartnershipInDB | None:
    doc = await db[COLLECTION_NAME].find_one({"_id": _normalize_id(partnership_id)})
    return _serialize(doc) if doc else None


async def count_partnerships(db: AsyncIOMotorDatabase) -> int:
    return await db[COLLECTION_NAME].count_documents({})


async def replace_many(db: AsyncIOMotorDatabase, documents: Iterable[dict]) -> None:
    await db[COLLECTION_NAME].delete_many({})
    if documents:
        await db[COLLECTION_NAME].insert_many(list(documents))


async def set_verified(db: AsyncIOMotorDatabase, partnership_id: str, verified: bool) -> None:
    await db[COLLECTION_NAME].update_one(
        {"_id": _normalize_id(partnership_id)},
        {"$set": {"verified": verified}},
    )