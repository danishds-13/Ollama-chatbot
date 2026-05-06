from fastapi import FastAPI
from llm import ask_llm
from commands import handle_command
from models import Query
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/", summary="This will list the initial loading page for the AI Assistant", description="This endpoint serves as a health check to confirm that the AI Assistant is running and ready to receive requests.")
def home():
    return {"status": "AI Assistant Running"}

@app.post("/chat", summary="Chat with the AI Assistant", description="Send a message to the AI Assistant and receive a response. The assistant can handle both natural language queries and specific commands." )
def chat(query: Query):
    cmd = handle_command(query.message)

    if cmd:
        return {"type": "command", "response": cmd}

    response = ask_llm(query.message)
    return {"type": "llm", "response": response}