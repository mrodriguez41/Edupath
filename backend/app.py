from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import os
from datetime import datetime

from routes_auth import router as auth_router
from routes_mod import router as mod_router
from routes_admin import router as admin_router
from routes_videos import router as videos_router

app = FastAPI(
    title="EduPath API",
    description="API para la plataforma educativa EduPath - Asociación civil de desarrollo educativo e inclusión social",
    version="1.0.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc",
)

# Configuración CORS para permitir peticiones desde Vercel
VERCEL_ORIGIN = os.getenv("VERCEL_ORIGIN", "https://edupath.vercel.app")
LOCALHOST_ORIGIN = "http://localhost:5174"

origins = [
    VERCEL_ORIGIN,
    "https://edupathh.vercel.app",  # URL real de Vercel (con doble h)
    LOCALHOST_ORIGIN,
    "http://localhost:3000",
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5174",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS", "HEAD"],
    allow_headers=["*"],
)

# Incluir routers
app.include_router(auth_router)
app.include_router(mod_router)
app.include_router(admin_router)
app.include_router(videos_router)


@app.get("/api/status", tags=["Health"])
@app.head("/api/status", tags=["Health"])
async def health_check():
    """Endpoint de estado para verificar que la API está funcionando."""
    return {
        "status": "ok",
        "service": "EduPath API",
        "version": "1.0.0",
        "timestamp": datetime.utcnow().isoformat() + "Z",
        "environment": os.getenv("ENVIRONMENT", "development"),
    }


@app.head("/api/ping", tags=["Health"])
@app.get("/api/ping", tags=["Health"])
async def ping():
    """Endpoint ligero para uptime monitoring (UptimeRobot, etc.)."""
    return {"status": "ok"}


@app.get("/api/info", tags=["Info"])
async def api_info():
    """Información general de la API."""
    return {
        "name": "EduPath API",
        "description": "API para la plataforma educativa EduPath",
        "organization": "EduPath A.C.",
        "mission": "Promover la igualdad de oportunidades, la inclusión y la accesibilidad mediante iniciativas que contribuyan al crecimiento de las personas",
        "contact": {
            "email": "contacto@edupath.org",
            "website": "https://edupath.org",
        },
    }


@app.exception_handler(404)
async def not_found_handler(request, exc):
    return JSONResponse(
        status_code=404,
        content={"detail": "Recurso no encontrado", "path": str(request.url)},
    )


@app.exception_handler(500)
async def internal_error_handler(request, exc):
    return JSONResponse(
        status_code=500,
        content={"detail": "Error interno del servidor", "path": str(request.url)},
    )


if __name__ == "__main__":
    import uvicorn

    port = int(os.getenv("PORT", 8000))
    uvicorn.run("app:app", host="0.0.0.0", port=port, reload=True)