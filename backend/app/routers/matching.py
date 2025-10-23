from typing import cast

from fastapi import APIRouter, Depends, HTTPException, Query

from ..dependencies import get_db
from ..repositories.organizations import get_organization, list_organizations
from ..schemas import Coordinates, MatchResult, OrganizationPublic, OrganizationType, SearchFilters
from ..services.matching import rank_matches

router = APIRouter(prefix="/api/matching", tags=["matching"])


@router.get("/{organization_id}", response_model=list[MatchResult])
async def match_partners(
    organization_id: str,
    top_k: int = Query(default=5, ge=1, le=20),
    sdg: list[int] | None = Query(default=None, description="Filter by SDG numbers"),
    organization_type: list[str] | None = Query(default=None, alias="type"),
    radius_km: float | None = Query(default=None, gt=0),
    origin_lat: float | None = Query(default=None),
    origin_lng: float | None = Query(default=None),
    db=Depends(get_db),
):
    user_org = await get_organization(db, organization_id)
    if user_org is None:
        raise HTTPException(status_code=404, detail="Organization not found")

    others = await list_organizations(db)
    filters = None
    if any([sdg, organization_type, radius_km, origin_lat, origin_lng]):
        origin = None
        if origin_lat is not None and origin_lng is not None:
            origin = Coordinates(lat=origin_lat, lng=origin_lng)
        org_types = None
        if organization_type:
            mapping = {
                "ngo": "NGO",
                "startup": "Startup",
                "university": "University",
                "government": "Government",
            }
            normalized = []
            for value in organization_type:
                key = value.strip().lower()
                if key in mapping:
                    normalized.append(mapping[key])
            if normalized:
                org_types = cast(list[OrganizationType], normalized)
        filters = SearchFilters(
            sdgs=sdg or None,
            organization_types=org_types,
            location_radius_km=radius_km,
            origin_coordinates=origin,
        )

    matches = rank_matches(user_org, others, filters, top_k=top_k)
    return [
        MatchResult(organization=OrganizationPublic.model_validate(match[0]), match_score=match[1])
        for match in matches
    ]
