# CHANGED: group C page agents on port 8194 (shared state, HITL, WebMCP, agent capabilities). The pages
# don't show how their agent is served (except the streaming page's ADKAgent block, used as written); each
# agent is wrapped and mounted the way the quickstart serves its agent (backend/main.py: ADKAgent +
# add_adk_fastapi_endpoint), at the path frontend/harness/agents-c.ts calls. Each mount is isolated so
# one broken page module cannot take the others down; the traceback goes to logs/backend-8194.log.
import importlib
import traceback

from ag_ui_adk import ADKAgent, add_adk_fastapi_endpoint
from fastapi import FastAPI

app = FastAPI()  # CHANGED: group app


def _wrap(agent, app_name: str) -> ADKAgent:  # CHANGED: the quickstart's ADKAgent options
    return ADKAgent(
        adk_agent=agent,
        app_name=app_name,
        user_id="demo_user",
        session_timeout_seconds=3600,
        use_in_memory_services=True,
    )


def _attr(module: str, name: str):  # CHANGED
    return getattr(importlib.import_module(module), name)


def _mount(path: str, build) -> None:  # CHANGED
    try:
        add_adk_fastapi_endpoint(app, build(), path=path)
        print(f"[group_c] mounted {path}", flush=True)
    except Exception:
        print(f"[group_c] FAILED {path}", flush=True)
        traceback.print_exc()


def _streaming() -> ADKAgent:
    shared_state_streaming_agent = _attr("c_shared_state_streaming", "shared_state_streaming_agent")  # CHANGED: import
    SHARED_STATE_STREAMING_PREDICT_STATE = _attr("c_shared_state_streaming", "SHARED_STATE_STREAMING_PREDICT_STATE")  # CHANGED: import
    # Doc (shared-state/streaming, "Pass the mapping to ADKAgent", src/agent_server.py), verbatim:
    middleware = ADKAgent(
        adk_agent=shared_state_streaming_agent,
        user_id="demo_user",
        session_timeout_seconds=3600,
        use_in_memory_services=True,
        predict_state=SHARED_STATE_STREAMING_PREDICT_STATE,
        streaming_function_call_arguments=True,
    )
    return middleware


_mount("/shared-state", lambda: _wrap(_attr("c_shared_state", "shared_state_read_write_agent"), "shared_state"))
_mount("/shared-state-streaming", _streaming)
_mount("/rendering-in-app", lambda: _wrap(_attr("c_rendering_in_app", "canvas_agent"), "rendering_in_app"))  # ADDED: the page gives no agent
_mount("/agent-readonly", lambda: _wrap(_attr("c_readonly", "agent"), "readonly"))
_mount("/human-in-the-loop", lambda: _wrap(_attr("c_hitl", "hitl_in_chat_book_call_agent"), "hitl"))
_mount("/subagents", lambda: _wrap(_attr("c_subagents", "subagents_root_agent"), "subagents"))
_mount("/agent-app-context", lambda: _attr("c_agent_app_context", "adk_agent"))  # the doc's own ADKAgent
# ADDED: Governed actions and WebMCP give no ADK agent; their frontend tools reach an ADK model only through
# AGUIToolset(). Stand-in: the frontend-tools page's agent (backend/a_frontend_tools.py).
_mount("/governed-actions", lambda: _wrap(_attr("a_frontend_tools", "agent"), "governed_actions"))
_mount("/webmcp", lambda: _wrap(_attr("a_frontend_tools", "agent"), "webmcp"))
