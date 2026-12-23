# CHANGED: group B (generative UI) page agents on port 8193. No page shows how its agent is served
# (the Code-tab routes call `${AGENT_URL}/<name>` on an agent_server / registry.py the pages never
# show); each doc agent is wrapped and mounted the way the quickstart serves its agent
# (backend/main.py: ADKAgent + add_adk_fastapi_endpoint), at the path its route or
# frontend/harness/agents-b.ts calls. Each mount is isolated so one broken page module cannot take
# the others down; the traceback goes to the log (logs/backend-8193.log).
import importlib
import traceback

from ag_ui_adk import ADKAgent, add_adk_fastapi_endpoint
from fastapi import FastAPI

app = FastAPI()  # CHANGED: group app


def _mount(path: str, module: str, attr: str) -> None:  # CHANGED
    try:
        agent = getattr(importlib.import_module(module), attr)
        add_adk_fastapi_endpoint(
            app,
            ADKAgent(
                adk_agent=agent,
                app_name=path.strip("/").replace("-", "_"),
                user_id="demo_user",
                session_timeout_seconds=3600,
                use_in_memory_services=True,
            ),
            path=path,
        )
        print(f"[group_b] mounted {path} <- {module}.{attr}", flush=True)
    except Exception:
        print(f"[group_b] FAILED {path} <- {module}.{attr}", flush=True)
        traceback.print_exc()


# Pages served through the shared /api/copilotkit runtime (frontend/harness/agents-b.ts).
_mount("/tool-based", "b_tool_based", "agent")
_mount("/tool-rendering", "agents.tool_rendering_agent", "tool_rendering_agent")
_mount("/components", "b_components", "agent")  # ADDED: Components and surfaces pages with ?agent=adk (b_components.py)

# Pages with their own Code-tab runtime route: the path each route calls.
_mount("/declarative_gen_ui", "agents.declarative_gen_ui_agent", "declarative_gen_ui_agent")
_mount("/a2ui_fixed_schema", "agents.a2ui_fixed_agent", "a2ui_fixed_agent")
_mount("/byoc_json_render", "agents.byoc_agents", "byoc_json_render_agent")
_mount("/declarative-hashbrown", "agents.byoc_agents", "byoc_hashbrown_agent")
_mount("/mcp-apps", "agents.mcp_apps_agent", "mcp_apps_agent")
_mount("/open_gen_ui", "agents.open_gen_ui_agents", "open_gen_ui_agent")
_mount("/open_gen_ui_advanced", "agents.open_gen_ui_agents", "open_gen_ui_advanced_agent")
