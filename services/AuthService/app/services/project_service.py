from typing import List, Optional
from uuid import UUID
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.exceptions import BadRequestException, NotFoundException
from app.repositories.project_repository import ProjectRepository
from app.models.project import Project
from app.schemas.project import ProjectCreate, ProjectUpdate

class ProjectService:
    def __init__(self, db: AsyncSession):
        self.project_repo = ProjectRepository(db)

    async def get_by_id(self, id) -> Project:
        return await self.project_repo.get_by_id(id)

    async def create(self, payload: ProjectCreate) -> Project:
        # Check if project code exists
        if await self.project_repo.get_by_code(payload.code.lower()):
            raise BadRequestException(message=f"A project with code '{payload.code}' already exists")

        newItem = Project(name=payload.name, code=payload.code, description=payload.description, is_active=payload.is_active)
        return await self.project_repo.create(newItem)

    async def list(self, 
            skip: int = 0, 
            limit: int = 10, 
            search: Optional[str] = None,
            is_active: Optional[bool] = None,
            sort_by: str = 'created_at',
            sort_order: str = 'desc'
        ) -> Project:
        return await self.project_repo.list(skip=skip, limit=limit, search=search,is_active=is_active,sort_by=sort_by,sort_order=sort_order)

    async def update(self, project: Project, update_data: ProjectUpdate) -> Project:
        data = update_data.model_dump(exclude_unset=True)
        # Check duplicate project code if code is being updated
        if "code" in data:
            code = data["code"].lower()
            existing = await self.project_repo.get_by_code(code)

            if existing and existing.id != project.id:
                raise BadRequestException(
                    message=f"A project with code '{code}' already exists"
                )
            data["code"] = code

        # Update project fields
        for field, value in data.items():
            setattr(project, field, value)
        return await self.project_repo.update(project)

    async def delete_item(self, item: Project) -> Project:
        return await self.project_repo.soft_delete(item)

    async def permanent_delete_item(self, item: Project) -> None:
        await self.project_repo.hard_delete(item)


    