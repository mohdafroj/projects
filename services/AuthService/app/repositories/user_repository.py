from typing import Optional, List
from sqlalchemy import select, asc, desc, func
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.user import User, Role

class UserRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_by_username(self, username: str) -> Optional[User]:
        query = select(User).where(User.username == username, User.is_deleted == False)
        result = await self.db.execute(query)
        return result.scalar_one_or_none()

    async def get_by_email(self, email: str) -> Optional[User]:
        query = select(User).where(User.email == email, User.is_deleted == False)
        result = await self.db.execute(query)
        return result.scalar_one_or_none()

    async def create(self, user: User) -> User:
        self.db.add(user)
        await self.db.flush()
        return user

    async def get_by_id(self, user_id: str) -> Optional[User]:
        query = select(User).where(User.id == user_id, User.is_deleted == False)
        result = await self.db.execute(query)
        return result.scalar_one_or_none()

    async def get_by_id_any(self, user_id: str) -> Optional[User]:
        query = select(User).where(User.id == user_id)
        result = await self.db.execute(query)
        return result.scalar_one_or_none()

    async def update(self, user: User) -> User:
        self.db.add(user)
        await self.db.flush()
        return user

    async def list(
            self, 
            skip: int = 0, 
            limit: int = 10,
            search: Optional[str] = None,
            is_active: Optional[bool] = None,
            sort_by: str = "created_at",
            sort_order: str = "desc",
        ) -> User:        
        query = select(User).where(User.is_deleted == False)

        # Filters
        if search:
            query = query.where(
                User.full_name.ilike(f"%{search}%") |
                User.email.ilike(f"%{search}%")
            )

        if is_active is not None:
            query = query.where(User.is_active == is_active)

        # Total count before pagination
        count_query = select(func.count()).select_from(
            query.order_by(None).subquery()
        )

        total_result = await self.db.execute(count_query)
        total = total_result.scalar_one()

        # Sorting
        allowed_sort_fields = {
            "full_name": User.full_name,
            "email": User.email,
            "created_at": User.created_at,
        }
        sort_column = allowed_sort_fields.get(sort_by, User.created_at)
        if sort_order.lower() == "asc":
            query = query.order_by(asc(sort_column))
        else:
            query = query.order_by(desc(sort_column))
    
        # Pagination
        query = query.offset(skip).limit(limit)
        result = await self.db.execute(query)
        return {
            "items": result.scalars().all(),
            "total": total,
            "skip": skip,
            "limit": limit,
        }

    async def soft_delete(self, user: User) -> User:
        from datetime import datetime, timezone
        user.is_deleted = True
        user.deleted_at = datetime.now(timezone.utc)
        self.db.add(user)
        await self.db.flush()
        return user

    async def hard_delete(self, user: User) -> None:
        await self.db.delete(user)
        await self.db.flush()

class RoleRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_by_name(self, name: str) -> Optional[Role]:
        query = select(Role).where(Role.name == name, Role.is_active == True)
        result = await self.db.execute(query)
        return result.scalar_one_or_none()
