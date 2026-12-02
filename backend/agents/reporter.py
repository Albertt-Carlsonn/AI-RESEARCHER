from langchain.agents import create_agent
from .prompts import REPORT_AGENT_PROMPT

def build_reporter(groq_model, tools):
    return create_agent(model=groq_model, system_prompt=REPORT_AGENT_PROMPT, tools=tools)
