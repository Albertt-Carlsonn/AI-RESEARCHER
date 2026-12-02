from typing import Annotated
from typing_extensions import TypedDict
from langgraph.graph.message import add_messages

class State(TypedDict):
    messages: Annotated[list, add_messages]
    research: str | None
    summary: str | None
    report: str | None
    status: str
    message: str
    pdf_path: str