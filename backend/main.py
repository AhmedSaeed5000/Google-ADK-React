from fastapi import FastAPI
from ag_ui_adk import ADKAgent, add_adk_fastapi_endpoint
from google.adk.agents import LlmAgent
from google.adk.models.lite_llm import LiteLlm  # CHANGED: no Google key; runs on OpenAI gpt-6-luna via LiteLlm

agent = LlmAgent(
    name="assistant",
    model=LiteLlm(model="openai/gpt-6-luna"),  # CHANGED: no Google key; runs on OpenAI gpt-6-luna via LiteLlm (doc uses gemini-3.8-flash)
    instruction="Be helpful and fun!"
)

adk_agent = ADKAgent(
    adk_agent=agent,
    app_name="demo_app",
    user_id="demo_user",
    session_timeout_seconds=3600,
    use_in_memory_services=True
)

app = FastAPI()
add_adk_fastapi_endpoint(app, adk_agent, path="/")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="localhost", port=8000)  # CHANGED: not used; start-all.sh runs `uvicorn main:app --port 8191` (never 8000)
