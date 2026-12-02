from uuid import uuid4
from backend.config import REPORTS
from langgraph.graph import StateGraph, START, END
from backend.agents.chatbot import build_chatbot
from backend.agents.researcher import build_researcher
from backend.agents.reporter import build_reporter
from backend.services.llm import create_models
from backend.services.mcp import get_tools
from .state import State

NO_RESULTS = 'NO RESOURCES AVAILABLE FOR THE GIVEN RESEARCH TOPIC'

def content_text(message):
    content = message.content
    if isinstance(content, str):
        return content
    return '\n'.join(b if isinstance(b, str) else b.get('text', '') for b in content if isinstance(b, (str, dict)))

async def build_graph():
    playwright_tools, pdf_tools = await get_tools()
    gemini_model, groq_model = create_models()
    chatbot_agent = build_chatbot()
    research_agent = build_researcher(gemini_model, playwright_tools)
    report_agent = build_reporter(groq_model, pdf_tools)

    async def chatbot_node(state: State):
        result = await chatbot_agent.ainvoke({'messages': state['messages']})
        response = result['structured_response']
        if response.do_report and response.do_report.strip():
            return {'research': response.do_report}
        return {'status': 'invalid_topic', 'message': response.message}

    async def research_node(state: State):
        topic = state['research']
        result = await research_agent.ainvoke({'messages': [{'role': 'user', 'content': f'research topic is {topic}'}]})
        response = content_text(result['messages'][-1])
        if not response.strip() or NO_RESULTS in response.upper():
            return {'status': 'no_results', 'message': NO_RESULTS, 'summary': response}
        return {'summary': response}

    async def report_node(state: State):
        text = state['summary']
        filename = f'{uuid4().hex}.pdf'
        path = REPORTS / filename
        result = await report_agent.ainvoke({'messages': [{'role': 'user', 'content': f'research summary: \n\n {text}\n\nWhen creating the PDF, use the exact outputFilename {filename}. Save it using the configured output directory. Do not use another filename.'}]})
        response = content_text(result['messages'][-1])
        if NO_RESULTS in response.upper():
            return {'status': 'no_results', 'message': NO_RESULTS}
        if not response.strip():
            raise ValueError('Empty report')
        if not path.is_file() or path.is_symlink() or path.resolve().parent != REPORTS.resolve():
            raise RuntimeError(f"MCP did not create the expected PDF: {filename}")
        with path.open("rb") as pdf:
            if pdf.read(5) != b"%PDF-":
                raise RuntimeError("MCP output is not a PDF")
        return {'report': response, 'status': 'completed', 'pdf_path': path.name}

    def router(state: State):
        return 'research' if state.get('research') else 'end'

    builder = StateGraph(State)
    builder.add_node('chatbot', chatbot_node)
    builder.add_node('research', research_node)
    builder.add_node('report', report_node)
    builder.add_edge(START, 'chatbot')
    builder.add_conditional_edges('chatbot', router, {'research': 'research', 'end': END})
    builder.add_conditional_edges('research', lambda state: 'end' if state.get('status') == 'no_results' else 'report', {'end': END, 'report': 'report'})
    builder.add_edge('report', END)
    return builder.compile()
