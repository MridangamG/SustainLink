from datetime import datetime
from typing import Annotated, Literal

from pydantic import BaseModel, EmailStr, Field, HttpUrl


OrganizationType = Literal["NGO", "Startup", "University", "Government"]


class Coordinates(BaseModel):
    lat: float = Field(..., ge=-90, le=90)
    lng: float = Field(..., ge=-180, le=180)


class Location(BaseModel):
    city: str
    state: str
    country: str
    coordinates: Coordinates


class OrganizationBase(BaseModel):
    name: str = Field(..., max_length=120)
    type: OrganizationType
    location: Location
    sdg_focus: list[Annotated[int, Field(ge=1, le=17)]]
    description: str = Field(..., max_length=500)
    needs: list[str] = Field(default_factory=list)
    website: HttpUrl | None = None
    contact_email: EmailStr | None = None
    logo_url: HttpUrl | None = None


class OrganizationCreate(OrganizationBase):
    pass


class OrganizationInDB(OrganizationBase):
    id: str
    embedding: list[float] = Field(default_factory=list)
    created_at: datetime
    updated_at: datetime


class OrganizationPublic(OrganizationInDB):
    pass


class MatchResult(BaseModel):
    organization: OrganizationPublic
    match_score: float


class DashboardStats(BaseModel):
    total_partnerships: int
    active_projects: int
    organizations: int
    people_impacted: int


class SDGDistribution(BaseModel):
    labels: list[str]
    data: list[int]


class PartnershipsOverTimePoint(BaseModel):
    month: str
    partnerships: int


class OrganizationTypeDistribution(BaseModel):
    type: OrganizationType
    count: int


class SearchFilters(BaseModel):
    sdgs: list[int] | None = None
    organization_types: list[OrganizationType] | None = None
    location_radius_km: float | None = Field(None, gt=0)
    origin_coordinates: Coordinates | None = None


class PartnershipBase(BaseModel):
    partnership_id: str
    org_a_id: str
    org_b_id: str
    sdg_goal: int = Field(ge=1, le=17)
    project_name: str
    description: str | None = None
    status: Literal["Active", "Completed", "On Hold"] = "Active"
    blockchain_tx: str | None = None
    start_date: datetime | None = None


class PartnershipCreate(PartnershipBase):
    created_at: datetime | None = None


class PartnershipInDB(PartnershipBase):
    id: str
    created_at: datetime
    verified: bool = False


class PartnershipPublic(PartnershipInDB):
    pass


class BlockchainTransaction(BaseModel):
    hash: str
    from_address: str | None = None
    to_address: str | None = None
    value_eth: float | None = None
    block_number: int | None = None
    timestamp: datetime | None = None
    explorer_url: HttpUrl


class PartnershipWithProof(PartnershipPublic):
    transaction: BlockchainTransaction | None = None
