from fastapi import FastAPI
from ag_ui_adk import ADKAgent, add_adk_fastapi_endpoint
from google.adk.agents import LlmAgent

agent = LlmAgent(
    name="assistant",
    model="gemini-3.1-flash-lite",  # CHANGED: cheapest Gemini for cost while building (doc uses gemini-3.8-flash)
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
