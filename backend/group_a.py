# CHANGED: group A page agents on port 8192 (chat, look and feel, threads, frontend tools). No page shows
# how its agent is served; each one is wrapped and mounted the way the quickstart serves its agent
# (backend/main.py: ADKAgent + add_adk_fastapi_endpoint), at /<agent-name>.
from ag_ui_adk import ADKAgent, add_adk_fastapi_endpoint
from fastapi import FastAPI

from a_frontend_tools import agent as frontend_tools_agent
from a_harness_agent import harness_agent
from a_programmatic_control import hitl_in_chat_agent
from a_reasoning import reasoning_agent

app = FastAPI()  # CHANGED: group app


def _wrap(agent, app_name: str) -> ADKAgent:  # CHANGED: the quickstart's ADKAgent options
    return ADKAgent(
        adk_agent=agent,
        app_name=app_name,
        user_id="demo_user",
        session_timeout_seconds=3600,
        use_in_memory_services=True,
    )


# Pages that show no agent at all get the quickstart agent.
for _name in [
    "agentic_chat", "prebuilt-sidebar", "prebuilt-popup", "chat-controls",
    "chat-customization-css", "chat-slots", "markdown", "headless-simple", "headless-complete",
    "multimodal-demo", "voice", "threads",
]:
    add_adk_fastapi_endpoint(app, _wrap(harness_agent, _name), path=f"/{_name}")

add_adk_fastapi_endpoint(app, _wrap(frontend_tools_agent, "frontend_tools"), path="/frontend_tools")
add_adk_fastapi_endpoint(app, _wrap(reasoning_agent, "reasoning"), path="/reasoning-default")
add_adk_fastapi_endpoint(app, _wrap(reasoning_agent, "reasoning"), path="/reasoning-custom")
add_adk_fastapi_endpoint(app, _wrap(hitl_in_chat_agent, "programmatic_control"), path="/programmatic_control")
