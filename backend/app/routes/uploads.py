from fastapi import APIRouter
from fastapi import UploadFile
from fastapi import File
from fastapi import HTTPException

import cloudinary
import cloudinary.uploader

from app.config import (
    CLOUDINARY_CLOUD_NAME,
    CLOUDINARY_API_KEY,
    CLOUDINARY_API_SECRET
)

cloudinary.config(
    cloud_name=CLOUDINARY_CLOUD_NAME,
    api_key=CLOUDINARY_API_KEY,
    api_secret=CLOUDINARY_API_SECRET
)

router = APIRouter(
    prefix="/uploads",
    tags=["Uploads"]
)

@router.post("/")
def upload_image(
    file: UploadFile = File(...)
):

    try:

        result = cloudinary.uploader.upload(
            file.file
        )

        return {
            "url": result["secure_url"]
        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )
    
    