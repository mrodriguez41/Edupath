import os
from dotenv import load_dotenv
import cloudinary
import cloudinary.uploader
import cloudinary.api
from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException, status, Query
from pydantic import BaseModel, Field
from typing import Optional, List

from models import User, UserRole, Video
from auth import get_current_user, require_roles
from database import get_videos_collection, get_users_collection
from bson import ObjectId

load_dotenv()

cloudinary.config(
    cloud_name=os.getenv("CLOUDINARY_CLOUD_NAME"),
    api_key=os.getenv("CLOUDINARY_API_KEY"),
    api_secret=os.getenv("CLOUDINARY_API_SECRET"),
    secure=True,
)

router = APIRouter(prefix="/api/videos", tags=["Videos"])


class VideoCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=200)
    description: str = Field(default="", max_length=2000)
    video_url: str = Field(..., min_length=1)
    cloudinary_public_id: str = Field(..., min_length=1)
    category: str = Field(..., min_length=1, max_length=100)
    academic_level: str = Field(..., min_length=1, max_length=100)


class VideoResponse(BaseModel):
    id: str
    title: str
    description: str
    video_url: str
    cloudinary_public_id: str
    category: str
    academic_level: str
    created_by: str
    created_by_name: Optional[str] = None
    created_at: Optional[str] = None


class UploadSignatureResponse(BaseModel):
    signature: str
    timestamp: int
    cloud_name: str
    api_key: str
    folder: str
    chunk_size: int


class VideoMetadataResponse(BaseModel):
    categories: List[str]
    academic_levels: List[str]


@router.get("", response_model=List[VideoResponse])
async def list_videos(
    category: Optional[str] = Query(None, description="Filtrar por categoría"),
    academic_level: Optional[str] = Query(None, description="Filtrar por nivel académico"),
):
    videos = Video.find_all(category=category, academic_level=academic_level)
    video_dicts = [v.to_dict() for v in videos]
    
    # Fetch user names for each video
    users_collection = get_users_collection()
    user_ids = list(set(v["created_by"] for v in video_dicts if v.get("created_by")))
    users = {}
    if user_ids:
        user_docs = users_collection.find({"_id": {"$in": [ObjectId(uid) for uid in user_ids]}})
        for u in user_docs:
            users[str(u["_id"])] = u.get("full_name", "Usuario desconocido")
    
    for v in video_dicts:
        v["created_by_name"] = users.get(v["created_by"], "Usuario desconocido")
    
    return video_dicts


@router.get("/metadata", response_model=VideoMetadataResponse)
async def get_metadata():
    categories = Video.get_categories()
    academic_levels = Video.get_academic_levels()
    return {
        "categories": categories,
        "academic_levels": academic_levels,
    }


@router.post("/upload-signature", response_model=UploadSignatureResponse)
async def get_upload_signature(
    current_user: User = Depends(require_roles(UserRole.ADMIN, UserRole.MODERATOR)),
):
    timestamp = int(datetime.utcnow().timestamp())
    folder = "edupath/videos"
    # Solo timestamp y folder para la firma - debe coincidir exactamente con lo que Cloudinary espera
    params_to_sign = {
        "timestamp": timestamp,
        "folder": folder,
    }
    signature = cloudinary.utils.api_sign_request(params_to_sign, os.getenv("CLOUDINARY_API_SECRET").strip())

    return {
        "signature": signature,
        "timestamp": timestamp,
        "cloud_name": os.getenv("CLOUDINARY_CLOUD_NAME"),
        "api_key": os.getenv("CLOUDINARY_API_KEY"),
        "folder": folder,
        "chunk_size": 20000000,
    }


@router.post("", response_model=VideoResponse, status_code=status.HTTP_201_CREATED)
async def create_video(
    data: VideoCreate,
    current_user: User = Depends(require_roles(UserRole.ADMIN, UserRole.MODERATOR)),
):
    video = Video(
        title=data.title,
        description=data.description,
        video_url=data.video_url,
        cloudinary_public_id=data.cloudinary_public_id,
        category=data.category,
        academic_level=data.academic_level,
        created_by=current_user.id,
    )
    video.save()
    video_dict = video.to_dict()
    video_dict["created_by_name"] = current_user.full_name
    return video_dict


@router.delete("/{video_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_video(
    video_id: str,
    current_user: User = Depends(require_roles(UserRole.ADMIN, UserRole.MODERATOR)),
):
    video = Video.find_by_id(video_id)
    if not video:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Video no encontrado",
        )

    try:
        cloudinary.uploader.destroy(
            video.cloudinary_public_id,
            resource_type="video",
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al eliminar de Cloudinary: {str(e)}",
        )

    deleted = Video.delete_by_id(video_id)
    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Video no encontrado en la base de datos",
        )