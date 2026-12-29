from fastapi import FastAPI
from contextlib import asynccontextmanager
from fastapi.middleware.cors import CORSMiddleware

async def lifespan(app: FastAPI):
    yield

app = FastAPI(lifespan=lifespan)

# origins = ["http://localhost:3000"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

from .api.routes.catalogue import catalogue_router

app.include_router(catalogue_router, prefix="/api/ops")

@app.get("/")
async def health():
    return {"Site is running"}