from typing import List, Optional
from uuid import UUID
from sqlalchemy import select, desc, asc, func
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.project import Project

class ProjectRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_by_id(self, id) -> Project:
        query = select(Project).where(Project.id == id)
        result = await self.db.execute(query)
        return result.scalar_one_or_none()
    
    async def get_by_code(self, code: str) -> Project:
        query = select(Project).where(Project.code == code)
        result = await self.db.execute(query)
        return result.scalar_one_or_none()

    async def create(self, item: Project) -> Project:
        self.db.add(item)
        await self.db.flush()
        return item

    async def list(
            self, 
            skip: int = 0, 
            limit: int = 10,
            search: Optional[str] = None,
            is_active: Optional[bool] = None,
            sort_by: str = "created_at",
            sort_order: str = "desc",
        ) :
        query = select(Project).where(Project.is_deleted == False)

        # Search
        if search:
            query = query.where(Project.name.iLike(f"%{search}%"))

        # Filters
        if is_active is not None:
            query = query.where(Project.is_active == is_active)

        # Sorting
        allowed_sort_fields = {
            "name": Project.name,
            "is_active": Project.is_active,
            "created_at": Project.created_at
        }
        sort_column = allowed_sort_fields.get(sort_by, Project.created_at)
        if sort_order.lower() == 'asc':
            query = query.order_by(asc(sort_column))
        else:
            query = query.order_by(desc(sort_column)) 

        # total count before pagination
        count_query = select(func.count()).select_from(
            query.order_by(None).subquery()
        )
        total_result = await self.db.execute(count_query)
        total = total_result.scalar_one()

        # Pagination
        query = query.offset(skip).limit(limit)

        result = await self.db.execute(query)
        return {
            "items": result.scalars().all(),
            "total": total,
            "skip": skip,
            "limit": limit,
        }

    async def update(self, item: Project) -> Project:
        self.db.add(item)
        await self.db.flush()
        return item
    
    async def soft_delete(self, item: Project) -> Project:
        from datetime import datetime, timezone
        item.is_deleted = True
        item.deleted_at = datetime.now(timezone.utc)
        self.db.add(item)
        await self.db.flush()
        return item

    async def hard_delete(self, item: Project) -> None:
        await self.db.delete(item)
        await self.db.flush()
