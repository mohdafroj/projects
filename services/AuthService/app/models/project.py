import uuid

from sqlalchemy import (
    String, Boolean, ForeignKey, UniqueConstraint
)
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base


class Project(Base):
    __tablename__ = "projects"

    name: Mapped[str] = mapped_column(
        String(150), nullable=False
    )

    code: Mapped[str] = mapped_column(
        String(50), unique=True, nullable=False
    )

    description: Mapped[str | None] = mapped_column(
        String(500), nullable=True
    )

    is_active: Mapped[bool] = mapped_column(
        Boolean, default=True, nullable=False
    )


class UserProjectAccess(Base):
    __tablename__ = "user_project_access"

    __table_args__ = (
        UniqueConstraint(
            "user_id", "project_id",
            name="uq_user_project_access"
        ),
    )

    user_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False
    )

    project_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("projects.id", ondelete="CASCADE"),
        nullable=False
    )

    is_active: Mapped[bool] = mapped_column(
        Boolean, default=True, nullable=False
    )