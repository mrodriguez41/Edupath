import os
from dotenv import load_dotenv
from pymongo import MongoClient, ASCENDING
from pymongo.database import Database
from pymongo.collection import Collection

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")
DB_NAME = os.getenv("DB_NAME", "edupath_clean")

_client: MongoClient = None
_db: Database = None


def get_client() -> MongoClient:
    global _client
    if _client is None:
        _client = MongoClient(DATABASE_URL)
    return _client


def get_db() -> Database:
    global _db
    if _db is None:
        _db = get_client()[DB_NAME]
        init_indexes(_db)
    return _db


def init_indexes(db: Database):
    """Crear índices necesarios en las colecciones."""
    users: Collection = db["users"]
    users.create_index([("email", ASCENDING)], unique=True)
    users.create_index([("role", ASCENDING)])
    users.create_index([("status", ASCENDING)])

    videos: Collection = db["videos"]
    videos.create_index([("category", ASCENDING)])
    videos.create_index([("academic_level", ASCENDING)])
    videos.create_index([("created_by", ASCENDING)])
    videos.create_index([("created_at", ASCENDING)])


def close_db():
    global _client, _db
    if _client:
        _client.close()
        _client = None
        _db = None