from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import lifespan
from .routers import dashboard, matching, organizations, partnerships

app = FastAPI(title="SustainLink API", version="0.1.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(organizations.router)
app.include_router(matching.router)
app.include_router(dashboard.router)
app.include_router(partnerships.router)


@app.get("/health")
async def health_check():
    return {"status": "ok"}
