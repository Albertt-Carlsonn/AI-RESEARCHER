import asyncio
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.routes.research import router
from backend.graph.workflow import build_graph

@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.graph = await build_graph()
    app.state.research_lock = asyncio.Lock()
    yield

app = FastAPI(title='AI Researcher API', lifespan=lifespan)
app.add_middleware(CORSMiddleware, allow_origins=['http://localhost:5173', 'http://127.0.0.1:5173'], allow_methods=['*'], allow_headers=['*'])
app.include_router(router)

@app.get('/')
async def root():
    return {'message': 'AI Researcher API is running'}
