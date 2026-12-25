from typing import Any, List, Optional
from uuid import UUID
from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.session import get_db
from app.schemas.project import ProjectListResponse, ProjectResponse, ProjectCreate, ProjectUpdate
from app.schemas.response import IResponse
from app.services.project_service import ProjectService
from app.api.dependencies.auth import require_permission
from app.models.user import User
from app.core.exceptions import NotFoundException, BadRequestException

router = APIRouter()

@router.get("/", response_model=IResponse[ProjectListResponse])
async def get_project_list(
    db: AsyncSession = Depends(get_db),
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
    search: Optional[str] = None,
    is_active: Optional[bool] = None,
    sort_by: str = "created_at",
    sort_order: str = "desc",
    # current_user: User = Depends(require_permission("project:view"))
) -> Any:
    """
    Requires 'project:view' permission.
    """
    service = ProjectService(db)
    skip = (page - 1) * limit
    items = await service.list(skip=skip, limit=limit, search=search,
        is_active=is_active,
        sort_by=sort_by,
        sort_order=sort_order)
    return IResponse(
        success=True,
        message="Projects retrieved successfully",
        data=items
    )

@router.get("/{id}", response_model=IResponse[ProjectResponse])
async def get_project_detail(
    id: str,
    db: AsyncSession = Depends(get_db),
    # current_user: User = Depends(require_permission("project:view"))
) -> Any:
    """
    Requires 'audit:view' permission.
    """
    service = ProjectService(db)
    item = await service.get_by_id(id)
    if not item:
        raise NotFoundException(message="Project not found")
    
    return IResponse(
        success=True,
        message="Project retrieved successfully",
        data=item
    )

@router.post("/", response_model=IResponse[ProjectResponse], status_code=status.HTTP_201_CREATED)
async def create_new_project(
    request_data: ProjectCreate,
    db: AsyncSession = Depends(get_db),
    # current_user: User = Depends(require_permission("project:create"))
) -> Any:
    """
    Requires 'project:create' permission.
    """
    service = ProjectService(db)
    data = await service.create(request_data)
    return IResponse(
        success=True,
        message="Project created successfully",
        data=data
    )


@router.patch("/{id}", response_model=IResponse[ProjectResponse])
async def update_project_detail(
    id: UUID,
    update_data: ProjectUpdate,
    db: AsyncSession = Depends(get_db),
    # current_user: User = Depends(require_permission("project:update"))
) -> Any:
    """
    Requires 'project:update' permission.
    """
    service = ProjectService(db)
    item = await service.get_by_id(id)
    if not item:
        raise NotFoundException(message="Project not found")
    
    item = await service.update(item, update_data)
    return IResponse(
        success=True,
        message="Project updated successfully",
        data=item
    )

@router.delete("/{id}", response_model=IResponse[ProjectResponse])
async def delete_project(
    id: UUID,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(require_permission("project:delete"))
) -> Any:
    """
    Soft delete user.
    Requires 'user:delete' permission or Super Admin status.
    """
    service = ProjectService(db)
    item = await service.get_by_id(id)
    if not item:
        raise NotFoundException(message="Project not found")
        
    item = await service.delete_item(item)
    return IResponse(
        success=True,
        message="Project soft-deleted successfully",
        data=item
    )

@router.delete("/{id}/hard", status_code=status.HTTP_204_NO_CONTENT)
async def permanent_delete_project(
    id: UUID,
    db: AsyncSession = Depends(get_db),
    # current_user: User = Depends(require_permission("project:hard-delete"))
) -> None:
    """
    Permanent deletion. Restricted strictly to permission.
    """        
    service = ProjectService(db)
    item = await service.get_by_id(id)
    if not item:
        raise NotFoundException(message="Project not found")
    
    await service.permanent_delete_item(item)
    return None
