from fastapi import APIRouter, Depends, HTTPException, status

from ..dependencies import get_db
from ..repositories.organizations import create_organization, get_organization, list_organizations
from ..schemas import OrganizationCreate, OrganizationPublic

router = APIRouter(prefix="/api/organizations", tags=["organizations"])


@router.post("", response_model=OrganizationPublic, status_code=status.HTTP_201_CREATED)
async def register_organization(payload: OrganizationCreate, db=Depends(get_db)):
    try:
        print(f"Received registration request: {payload.model_dump()}")
        organization = await create_organization(db, payload)
        print(f"Successfully created organization: {organization.id}")
        return organization
    except Exception as e:
        print(f"Error creating organization: {type(e).__name__}: {e}")
        import traceback
        traceback.print_exc()
        raise


@router.get("/{organization_id}", response_model=OrganizationPublic)
async def retrieve_organization(organization_id: str, db=Depends(get_db)):
    organization = await get_organization(db, organization_id)
    if organization is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Organization not found")
    return organization


@router.get("", response_model=list[OrganizationPublic])
async def list_all_organizations(db=Depends(get_db)):
    return await list_organizations(db)
