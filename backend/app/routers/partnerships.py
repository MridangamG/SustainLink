from fastapi import APIRouter, Depends, HTTPException, status

from ..dependencies import get_db
from ..repositories.partnerships import (
    create_partnership,
    get_partnership,
    list_partnerships,
    set_verified,
)
from ..schemas import (
    BlockchainTransaction,
    PartnershipCreate,
    PartnershipPublic,
    PartnershipWithProof,
)
from ..services.blockchain import fetch_transaction

router = APIRouter(prefix="/api/partnerships", tags=["partnerships"])


def _to_public(
    partnership: PartnershipPublic, transaction: BlockchainTransaction | None
) -> PartnershipWithProof:
    data = partnership.model_dump()
    verified = data.get("verified", False) or bool(transaction)
    data["verified"] = verified
    data["transaction"] = transaction
    return PartnershipWithProof.model_validate(data)


@router.post("", response_model=PartnershipWithProof, status_code=status.HTTP_201_CREATED)
async def register_partnership(payload: PartnershipCreate, db=Depends(get_db)):
    partnership = await create_partnership(db, payload)
    transaction = None
    if partnership.blockchain_tx:
        transaction = await fetch_transaction(partnership.blockchain_tx)
        if transaction:
            await set_verified(db, partnership.id, True)
            partnership.verified = True
    public = PartnershipPublic.model_validate(partnership.model_dump())
    return _to_public(public, transaction)


@router.get("", response_model=list[PartnershipPublic])
async def list_all_partnerships(db=Depends(get_db)):
    partnerships = await list_partnerships(db)
    return [PartnershipPublic.model_validate(item.model_dump()) for item in partnerships]


@router.get("/verified", response_model=list[PartnershipWithProof])
async def list_verified_partnerships(db=Depends(get_db)):
    partnerships = await list_partnerships(db)
    enriched = []
    for partnership in partnerships:
        if not partnership.blockchain_tx and not partnership.verified:
            continue
        transaction = None
        if partnership.blockchain_tx:
            transaction = await fetch_transaction(partnership.blockchain_tx)
        if not transaction and not partnership.verified:
            continue
        public = PartnershipPublic.model_validate(partnership.model_dump())
        enriched.append(_to_public(public, transaction))
    return enriched


@router.get("/{partnership_id}", response_model=PartnershipWithProof)
async def retrieve_partnership(partnership_id: str, db=Depends(get_db)):
    partnership = await get_partnership(db, partnership_id)
    if partnership is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Partnership not found")
    transaction = None
    if partnership.blockchain_tx:
        transaction = await fetch_transaction(partnership.blockchain_tx)
    public = PartnershipPublic.model_validate(partnership.model_dump())
    return _to_public(public, transaction)
