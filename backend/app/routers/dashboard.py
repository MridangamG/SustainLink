from collections import Counter, defaultdict
from datetime import datetime

from fastapi import APIRouter, Depends

from ..dependencies import get_db
from ..repositories.organizations import count_organizations, list_organizations
from ..repositories.partnerships import count_partnerships, list_partnerships
from ..schemas import (
    DashboardStats,
    OrganizationTypeDistribution,
    PartnershipsOverTimePoint,
    SDGDistribution,
)

router = APIRouter(prefix="/api/dashboard", tags=["dashboard"])


@router.get("/stats", response_model=DashboardStats)
async def get_stats(db=Depends(get_db)):
    total_partnerships = await count_partnerships(db)
    organizations_total = await count_organizations(db)
    partnerships = await list_partnerships(db)
    active_projects = sum(1 for item in partnerships if item.status == "Active")
    # Placeholder impact metric until data available
    people_impacted = 2300000 if partnerships else 0
    return DashboardStats(
        total_partnerships=total_partnerships,
        active_projects=active_projects,
        organizations=organizations_total,
        people_impacted=people_impacted,
    )


@router.get("/sdg-distribution", response_model=SDGDistribution)
async def sdg_distribution(db=Depends(get_db)):
    organizations = await list_organizations(db)
    counter = Counter()
    for org in organizations:
        counter.update(org.sdg_focus)
    labels = [f"SDG {i}" for i in range(1, 18)]
    data = [counter.get(i, 0) for i in range(1, 18)]
    return SDGDistribution(labels=labels, data=data)


@router.get("/organization-types", response_model=list[OrganizationTypeDistribution])
async def organization_type_distribution(db=Depends(get_db)):
    organizations = await list_organizations(db)
    counter = Counter(org.type for org in organizations)
    return [
        OrganizationTypeDistribution(type=key, count=value)
        for key, value in counter.items()
    ]


@router.get("/partnerships/timeline", response_model=list[PartnershipsOverTimePoint])
async def partnerships_timeline(db=Depends(get_db)):
    partnerships = await list_partnerships(db)
    buckets: dict[str, int] = defaultdict(int)
    for item in partnerships:
        date = item.start_date or item.created_at
        if isinstance(date, datetime):
            label = date.strftime("%Y-%m")
            buckets[label] += 1
    return [
        PartnershipsOverTimePoint(month=month, partnerships=count)
        for month, count in sorted(buckets.items())
    ]
