from typing import Literal
from pydantic import BaseModel, Field

class ResearchRequest(BaseModel):
    topic: str = Field(max_length=2000)

class ResearchResponse(BaseModel):
    status: Literal['completed', 'invalid_topic', 'no_results', 'error']
    message: str | None = None
    report: str | None = None
    pdf_url: str | None = None
