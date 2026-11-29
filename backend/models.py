import enum
from datetime import datetime
from typing import Optional
from bson import ObjectId
from pymongo.collection import Collection
from database import get_db


class UserRole(str, enum.Enum):
    STUDENT = "student"
    MODERATOR = "moderator"
    ADMIN = "admin"


class UserStatus(str, enum.Enum):
    ACTIVE = "active"
    SUSPENDED = "suspended"


COLLECTION_NAME = "users"
VIDEOS_COLLECTION = "videos"


def get_users_collection() -> Collection:
    db = get_db()
    return db[COLLECTION_NAME]


def get_videos_collection() -> Collection:
    db = get_db()
    return db[VIDEOS_COLLECTION]


class User:
    def __init__(
        self,
        full_name: str,
        email: str,
        password_hash: str,
        role: UserRole = UserRole.STUDENT,
        status: UserStatus = UserStatus.ACTIVE,
        prefer_lsm: bool = False,
        prefer_cc: bool = False,
        prefer_high_contrast: bool = False,
        created_at: Optional[datetime] = None,
        _id: Optional[ObjectId] = None,
    ):
        self._id = _id or ObjectId()
        self.full_name = full_name
        self.email = email
        self.password_hash = password_hash
        self.role = role
        self.status = status
        self.prefer_lsm = prefer_lsm
        self.prefer_cc = prefer_cc
        self.prefer_high_contrast = prefer_high_contrast
        self.created_at = created_at or datetime.utcnow()

    @property
    def id(self) -> str:
        return str(self._id)

    def to_dict(self, include_private: bool = False) -> dict:
        data = {
            "id": self.id,
            "full_name": self.full_name,
            "email": self.email,
            "role": self.role.value if isinstance(self.role, UserRole) else self.role,
            "status": self.status.value if isinstance(self.status, UserStatus) else self.status,
            "prefer_lsm": self.prefer_lsm,
            "prefer_cc": self.prefer_cc,
            "prefer_high_contrast": self.prefer_high_contrast,
            "created_at": self.created_at.isoformat() + "Z" if self.created_at else None,
        }
        if include_private:
            data["password_hash"] = self.password_hash
        return data

    def to_mongo(self) -> dict:
        return {
            "_id": self._id,
            "full_name": self.full_name,
            "email": self.email,
            "password_hash": self.password_hash,
            "role": self.role.value if isinstance(self.role, UserRole) else self.role,
            "status": self.status.value if isinstance(self.status, UserStatus) else self.status,
            "prefer_lsm": self.prefer_lsm,
            "prefer_cc": self.prefer_cc,
            "prefer_high_contrast": self.prefer_high_contrast,
            "created_at": self.created_at,
        }

    @classmethod
    def from_mongo(cls, data: dict) -> "User":
        return cls(
            _id=data.get("_id"),
            full_name=data["full_name"],
            email=data["email"],
            password_hash=data["password_hash"],
            role=UserRole(data["role"]) if isinstance(data["role"], str) else data["role"],
            status=UserStatus(data["status"]) if isinstance(data["status"], str) else data["status"],
            prefer_lsm=data.get("prefer_lsm", False),
            prefer_cc=data.get("prefer_cc", False),
            prefer_high_contrast=data.get("prefer_high_contrast", False),
            created_at=data.get("created_at"),
        )

    def save(self) -> "User":
        collection = get_users_collection()
        collection.replace_one({"_id": self._id}, self.to_mongo(), upsert=True)
        return self

    @classmethod
    def find_by_id(cls, user_id: str) -> Optional["User"]:
        collection = get_users_collection()
        data = collection.find_one({"_id": ObjectId(user_id)})
        return cls.from_mongo(data) if data else None

    @classmethod
    def find_by_email(cls, email: str) -> Optional["User"]:
        collection = get_users_collection()
        data = collection.find_one({"email": email})
        return cls.from_mongo(data) if data else None

    @classmethod
    def find_all(cls) -> list["User"]:
        collection = get_users_collection()
        return [cls.from_mongo(doc) for doc in collection.find()]

    @classmethod
    def find_by_role(cls, role: UserRole) -> list["User"]:
        collection = get_users_collection()
        return [cls.from_mongo(doc) for doc in collection.find({"role": role.value})]


class Video:
    def __init__(
        self,
        title: str,
        description: str,
        video_url: str,
        cloudinary_public_id: str,
        category: str,
        academic_level: str,
        created_by: str,
        created_at: Optional[datetime] = None,
        _id: Optional[ObjectId] = None,
    ):
        self._id = _id or ObjectId()
        self.title = title
        self.description = description
        self.video_url = video_url
        self.cloudinary_public_id = cloudinary_public_id
        self.category = category
        self.academic_level = academic_level
        self.created_by = created_by
        self.created_at = created_at or datetime.utcnow()

    @property
    def id(self) -> str:
        return str(self._id)

    def to_dict(self) -> dict:
        return {
            "id": self.id,
            "title": self.title,
            "description": self.description,
            "video_url": self.video_url,
            "cloudinary_public_id": self.cloudinary_public_id,
            "category": self.category,
            "academic_level": self.academic_level,
            "created_by": self.created_by,
            "created_at": self.created_at.isoformat() + "Z" if self.created_at else None,
        }

    def to_mongo(self) -> dict:
        return {
            "_id": self._id,
            "title": self.title,
            "description": self.description,
            "video_url": self.video_url,
            "cloudinary_public_id": self.cloudinary_public_id,
            "category": self.category,
            "academic_level": self.academic_level,
            "created_by": self.created_by,
            "created_at": self.created_at,
        }

    @classmethod
    def from_mongo(cls, data: dict) -> "Video":
        return cls(
            _id=data.get("_id"),
            title=data["title"],
            description=data.get("description", ""),
            video_url=data["video_url"],
            cloudinary_public_id=data["cloudinary_public_id"],
            category=data["category"],
            academic_level=data["academic_level"],
            created_by=data["created_by"],
            created_at=data.get("created_at"),
        )

    def save(self) -> "Video":
        collection = get_videos_collection()
        collection.replace_one({"_id": self._id}, self.to_mongo(), upsert=True)
        return self

    @classmethod
    def find_by_id(cls, video_id: str) -> Optional["Video"]:
        collection = get_videos_collection()
        data = collection.find_one({"_id": ObjectId(video_id)})
        return cls.from_mongo(data) if data else None

    @classmethod
    def find_all(cls, category: Optional[str] = None, academic_level: Optional[str] = None) -> list["Video"]:
        collection = get_videos_collection()
        query = {}
        if category:
            query["category"] = category
        if academic_level:
            query["academic_level"] = academic_level
        return [cls.from_mongo(doc) for doc in collection.find(query).sort("created_at", -1)]

    @classmethod
    def get_categories(cls) -> list[str]:
        collection = get_videos_collection()
        return sorted(collection.distinct("category"))

    @classmethod
    def get_academic_levels(cls) -> list[str]:
        collection = get_videos_collection()
        return sorted(collection.distinct("academic_level"))

    @classmethod
    def delete_by_id(cls, video_id: str) -> bool:
        collection = get_videos_collection()
        result = collection.delete_one({"_id": ObjectId(video_id)})
        return result.deleted_count > 0