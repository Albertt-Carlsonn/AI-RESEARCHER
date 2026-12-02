import logging
from uuid import UUID
from fastapi import APIRouter, Request, HTTPException
from fastapi.responses import FileResponse
from backend.config import REPORTS
from backend.schemas.research import ResearchRequest, ResearchResponse

router = APIRouter()
logger = logging.getLogger(__name__)

@router.post('/research', response_model=ResearchResponse)
async def research(payload: ResearchRequest, request: Request):
    topic = payload.topic.strip()
    if not topic:
        return ResearchResponse(status='invalid_topic', message='Please enter a research topic.')
    try:
        async with request.app.state.research_lock:
            result = await request.app.state.graph.ainvoke({'messages': [{'role': 'user', 'content': topic}]})
        return ResearchResponse(status=result['status'], message=result.get('message'), report=result.get('report'), pdf_url=f"/reports/{result['pdf_path']}" if result.get('pdf_path') else None)
    except Exception:
        logger.exception('Research failed')
        return ResearchResponse(status='error', message='Something went wrong. Please try again later.')

@router.get('/reports/{filename}')
async def download(filename: str):
    try:
        if not filename.endswith('.pdf') or UUID(filename[:-4]).hex + '.pdf' != filename:
            raise ValueError()
    except ValueError:
        raise HTTPException(404, 'Report not found')
    path = REPORTS / filename
    if not path.is_file():
        raise HTTPException(404, 'Report not found')
    return FileResponse(path, media_type='application/pdf', filename=filename)
