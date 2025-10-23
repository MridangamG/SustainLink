from functools import lru_cache
import os

from dotenv import load_dotenv
from pydantic import BaseModel, Field

load_dotenv()


class Settings(BaseModel):
    mongodb_uri: str = Field(default=os.getenv("MONGODB_URI", "mongodb://localhost:27017"))
    database_name: str = Field(default=os.getenv("MONGODB_DB", "sustainlink"))
    embedding_model_name: str = Field(
        default=os.getenv("EMBEDDING_MODEL", "sentence-transformers/all-MiniLM-L6-v2")
    )
    etherscan_api_key: str | None = os.getenv("ETHERSCAN_API_KEY")


@lru_cache
def get_settings() -> Settings:
    return Settings()
