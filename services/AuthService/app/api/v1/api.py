from fastapi import APIRouter
from app.api.v1.endpoints import auth, users, audit, rbac, project

api_router = APIRouter()
api_router.include_router(auth.router, prefix="/auth", tags=["Auth"])
api_router.include_router(users.router, prefix="/users", tags=["Users"])
api_router.include_router(audit.router, prefix="/audit-logs", tags=["Audit Logs"])
api_router.include_router(rbac.router, prefix="/rbac", tags=["IAM Management"])
api_router.include_router(project.router, prefix="/projects", tags=["Project Management"])

