from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import evaluation, resume


app = FastAPI(
    title="Backend API for HireMesh",
    description="Multi-model AI interview intelligence platform powered by Mesh API.",
    version="1.0.0",
)


# Allow the Next.js frontend to communicate with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3001",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Register API routers
app.include_router(resume.router)
app.include_router(evaluation.router)


@app.get("/")
def root():
    return {
        "message": "HireMesh backend is running",
        "status": "healthy",
        "docs": "/docs",
    }