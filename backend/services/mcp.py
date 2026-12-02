import sys
from backend.config import REPORTS
from langchain_mcp_adapters.client import MultiServerMCPClient

async def get_tools():
    command = "npx.cmd" if sys.platform == "win32" else "npx"
    playwright_config = MultiServerMCPClient({
        "playwright": {"transport": "stdio", "command": command,
                       "args": ["-y", "@playwright/mcp@latest"]}
    })
    markdowntopdf_config = MultiServerMCPClient({
        "markdown2pdf": {"transport": "stdio", "command": command,
                         "args": ["-y", "markdown2pdf-mcp@latest"],
                         "env": {"M2P_OUTPUT_DIR": str(REPORTS)}}
    })
    return await playwright_config.get_tools(), await markdowntopdf_config.get_tools()
