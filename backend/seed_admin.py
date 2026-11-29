import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from database import get_db, init_indexes
from models import User, UserRole, UserStatus, get_users_collection
from auth import hash_password


def seed_admin():
    db = get_db()
    init_indexes(db)

    collection = get_users_collection()

    admin_email = os.getenv("ADMIN_EMAIL", "admin@edupath.org")
    admin_password = os.getenv("ADMIN_PASSWORD", "AdminPass123!")
    admin_name = os.getenv("ADMIN_NAME", "Administrador EduPath")

    existing = collection.find_one({"email": admin_email})
    if existing:
        print(f"Usuario admin ya existe: {admin_email}")
        if existing.get("role") != UserRole.ADMIN.value:
            collection.update_one({"_id": existing["_id"]}, {"$set": {"role": UserRole.ADMIN.value}})
            print("Rol actualizado a ADMIN")
        return

    admin = User(
        full_name=admin_name,
        email=admin_email,
        password_hash=hash_password(admin_password),
        role=UserRole.ADMIN,
        status=UserStatus.ACTIVE,
    )
    admin.save()
    print(f"Usuario admin creado exitosamente: {admin_email}")
    print(f"Contraseña: {admin_password}")
    print("¡IMPORTANTE: Cambie la contraseña después del primer inicio de sesión!")


if __name__ == "__main__":
    seed_admin()