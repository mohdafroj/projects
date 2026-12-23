from typing import Optional, List
from sqlalchemy import select, func, asc, desc
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload
from app.models.user import Role, Permission

class RoleRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_by_name(self, name: str) -> Optional[Role]:
        query = select(Role).where(Role.name == name, Role.is_deleted == False)
        result = await self.db.execute(query)
        return result.scalar_one_or_none()

    async def get_by_id(self, role_id: str) -> Optional[Role]:
        query = select(Role).where(Role.id == role_id, Role.is_deleted == False).options(selectinload(Role.permissions))
        result = await self.db.execute(query)
        return result.scalar_one_or_none()

    async def create(self, role: Role) -> Role:
        self.db.add(role)
        await self.db.flush()
        return role

    async def update(self, role: Role) -> Role:
        self.db.add(role)
        await self.db.flush()
        return role

    async def list(
            self, 
            skip: int = 0, 
            limit: int = 10,
            search: Optional[str] = None,
            is_active: Optional[bool] = None,
            sort_by: str = "created_at",
            sort_order: str = "desc",
            ) -> List[Role]:
        query = select(Role).where(Role.is_deleted == False)
        # Filters
        if search:
            query = query.where(
                Role.name.ilike(f"%{search}%")
            )

        if is_active is not None:
            query = query.where(Role.is_active == is_active)
            
        # Total count before pagination
        count_query = select(func.count()).select_from(
            query.order_by(None).subquery()
        )
        total_result = await self.db.execute(count_query)
        total = total_result.scalar_one()

        # Sorting
        allowed_sort_fields = {
            "name": Role.name,
            "created_at": Role.created_at,
        }
        sort_column = allowed_sort_fields.get(sort_by, Role.created_at)
        if sort_order.lower() == "asc":
            query = query.order_by(asc(sort_column))
        else:
            query = query.order_by(desc(sort_column))

        # Pagination
        query = query.offset(skip).limit(limit)

        # Fetch optional permissions
        query = query.options(selectinload(Role.permissions))
        result = await self.db.execute(query)
        return {
            "items": result.scalars().all(),
            "total": total,
            "skip": skip,
            "limit": limit,
        }

    async def delete(self, role: Role) -> None:
        role.is_deleted = True
        self.db.add(role)
        await self.db.flush()


class PermissionRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_by_name(self, name: str) -> Optional[Permission]:
        query = select(Permission).where(Permission.name == name, Permission.is_deleted == False)
        result = await self.db.execute(query)
        return result.scalar_one_or_none()

    async def get_by_id(self, permission_id: str) -> Optional[Permission]:
        query = select(Permission).where(Permission.id == permission_id, Permission.is_deleted == False)
        result = await self.db.execute(query)
        return result.scalar_one_or_none()

    async def get_by_ids(self, permission_ids: List[str]) -> List[Permission]:
        query = select(Permission).where(Permission.id.in_(permission_ids), Permission.is_deleted == False)
        result = await self.db.execute(query)
        return result.scalars().all()

    async def create(self, permission: Permission) -> Permission:
        self.db.add(permission)
        await self.db.flush()
        return permission

    async def update(self, permission: Permission) -> Permission:
        self.db.add(permission)
        await self.db.flush()
        return permission

    async def list(self, skip: int = 0, limit: int = 100) -> List[Permission]:
        query = select(Permission).where(Permission.is_deleted == False).offset(skip).limit(limit)
        result = await self.db.execute(query)
        return result.scalars().all()

    async def delete(self, permission: Permission) -> None:
        permission.is_deleted = True
        self.db.add(permission)
        await self.db.flush()
