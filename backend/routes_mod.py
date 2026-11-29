from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel

from models import User, UserRole, UserStatus, get_users_collection
from auth import get_current_user, require_roles


router = APIRouter(prefix="/api/mod", tags=["Moderator"])


class UserStatusUpdate(BaseModel):
    status: UserStatus


@router.get("/users")
def list_users(current_user: User = Depends(require_roles(UserRole.ADMIN, UserRole.MODERATOR))):
    users = User.find_all()
    return [u.to_dict() for u in users]


@router.patch("/users/{user_id}/status")
def update_user_status(
    user_id: str,
    data: UserStatusUpdate,
    current_user: User = Depends(require_roles(UserRole.ADMIN, UserRole.MODERATOR)),
):
    target_user = User.find_by_id(user_id)
    if not target_user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Usuario no encontrado",
        )

    if target_user.role == UserRole.ADMIN:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="No se puede suspender a un administrador",
        )

    if target_user.id == current_user.id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No puede cambiar su propio estado",
        )

    target_user.status = data.status
    target_user.save()

    return target_user.to_dict()