from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_groq import ChatGroq

def create_models():
    return (
        ChatGoogleGenerativeAI(model='gemini-3.1-flash-lite', max_tokens=500),
        ChatGroq(model='openai/gpt-oss-120b'),
    )
