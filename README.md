# AI Researcher

AI Researcher is an AI-powered multi-agent application that automates web research, summarizes relevant findings, and generates structured research reports with downloadable PDF files.

The project was originally developed in a Jupyter notebook using LangChain, LangGraph, and Model Context Protocol (MCP).

## How It Works

- **Chatbot Agent:** Identifies whether the user's input contains a valid research topic and routes it to the research agent.
- **Research Agent:** Uses Playwright MCP tools to gather relevant web information, summarize key findings, and include source URLs when available.
- **Report Agent:** Transforms the research summary into a structured report and uses the Markdown-to-PDF MCP server to generate a downloadable PDF.

```mermaid
flowchart TD
    A[User Input] --> B[Chatbot Agent]
    B -->|Valid topic| C[Research Agent]
    B -->|Unrelated input| D[End]
    C --> E[Report Agent]
    E --> F[Research Report and PDF]
    C -.-> G[Playwright MCP]
    E -.-> H[Markdown-to-PDF MCP]
```

## Screenshots
<img width="1917" height="908" alt="Screenshot 2026-12-02 162749" src="https://github.com/user-attachments/assets/27f887f5-7bae-4781-924f-a9c54c2c45e0" />
<img width="1917" height="910" alt="Screenshot 2026-12-02 162955" src="https://github.com/user-attachments/assets/34b16c08-9886-4b1d-b59d-5f3ea15dda14" />
<img width="1917" height="908" alt="Screenshot 2026-12-02 163013" src="https://github.com/user-attachments/assets/917ffc96-d67e-42d2-98de-d8e7a9f6dc75" />
<img width="1917" height="908" alt="Screenshot 2026-12-02 163039" src="https://github.com/user-attachments/assets/3f10b227-b14b-4c6f-ba74-900ad2c0e06c" />



## Technologies Used

- Python, LangChain, LangGraph, MCP
- Google Gemini 3.1 Flash-Lite and GPT-OSS 120B via Groq
- Playwright MCP and Markdown-to-PDF MCP
- FastAPI, React, Vite, and Tailwind CSS

## Limitations

This project relies on free-tier LLM API access, which limits the amount of research that can be performed and the depth and consistency of generated reports. API rate limits, token limits, and model availability may also affect performance. The research agent is instructed to limit its search tool calls to three. Generated findings and references should be independently verified.

## Development Note

I developed the core multi-agent workflow in a Jupyter notebook, focusing on agent orchestration, prompt engineering, LLM integration, and MCP tool usage. I used AI-assisted development to help create and structure the frontend and backend, integrate my existing agent code, and turn the notebook-based workflow into a functional full-stack application.

## Running Locally

Install Python and Node.js (including npm and npx). From the project root, install the backend dependencies:

```bash
uv sync
```

Alternatively, use `pip install -r requirements.txt` in a virtual environment.

Create a `.env` file in the project root:

```env
GOOGLE_API_KEY=your_google_api_key
GROQ_API_KEY=your_groq_api_key
```

Start the backend:

```bash
uv run uvicorn backend.main:app
```

In another terminal, enter the `frontend` directory and create a `.env` file there:

```env
VITE_API_URL=http://localhost:8000
VITE_DEMO_MODE=false
```

Install and start the frontend:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite. The MCP servers require Node.js and a working browser; if needed, install Chromium using `npx playwright install chromium`.

Do not commit API keys or `.env` files to GitHub.
