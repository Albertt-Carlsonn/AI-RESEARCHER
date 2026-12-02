from pydantic import BaseModel, Field
from langchain.agents import create_agent
from .prompts import CHATBOT_AGENT_PROMPT

class agentReport(BaseModel):
    message: str = Field(description='The response of the agent')
    do_report: str | None = Field(description='If do report, put topic', default=None)

def build_chatbot():
    return create_agent(model='google_genai:gemini-3.1-flash-lite', system_prompt=CHATBOT_AGENT_PROMPT, response_format=agentReport)
