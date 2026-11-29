from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel

from models import User, UserRole, get_users_collection
from auth import get_current_user, require_roles


router = APIRouter(prefix="/api/admin", tags=["Admin"])


class UserRoleUpdate(BaseModel):
    role: UserRole


@router.patch("/users/{user_id}/role")
def update_user_role(
    user_id: str,
    data: UserRoleUpdate,
    current_user: User = Depends(require_roles(UserRole.ADMIN)),
):
    target_user = User.find_by_id(user_id)
    if not target_user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Usuario no encontrado",
        )

    if target_user.id == current_user.id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No puede cambiar su propio rol",
        )

    target_user.role = data.role
    target_user.save()

    return target_user.to_dict()


@router.get("/dashboard")
def admin_dashboard(current_user: User = Depends(require_roles(UserRole.ADMIN))):
    return {
        "message": "Panel de administración - Listo para integración con Cloudinary",
        "sections": [
            "Gestión de Roles",
            "Subida de Videos (Cloudinary)",
            "Configuración de la Plataforma",
        ],
    }