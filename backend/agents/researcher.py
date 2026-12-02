from langchain.agents import create_agent
from .prompts import RESEARCH_AGENT_PROMPT

def build_researcher(gemini_model, tools):
    return create_agent(model=gemini_model, system_prompt=RESEARCH_AGENT_PROMPT, tools=tools)
