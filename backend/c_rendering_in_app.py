# ADDED: agent for google-adk/shared-state/rendering-in-app. The page's "Try it" asks the agent to add a
# task, but the page shows no agent, and the quickstart agent has no tool that writes `items`
# (FINDINGS.md #51). Stand-in built the way the Shared State page says: a tool that writes
# `tool_context.state`, plus AGUIToolset(). The instruction reads the same state back.
import json

from ag_ui_adk import AGUIToolset
from google.adk.agents import LlmAgent
from google.adk.agents.readonly_context import ReadonlyContext
from google.adk.models.lite_llm import LiteLlm
from google.adk.tools import ToolContext
from pydantic import BaseModel


class Item(BaseModel):
    id: str
    label: str
    done: bool


def set_items(tool_context: ToolContext, items: list[Item]) -> dict:
    """Replace the canvas task list. Always pass the FULL list (existing + new), not a diff."""
    tool_context.state["items"] = [Item.model_validate(i).model_dump() for i in items]
    return {"status": "ok", "count": len(items)}


def build_instruction(ctx: ReadonlyContext) -> str:
    return (
        "You help the user manage the task list on their canvas. To add or change tasks, call "
        f"set_items once with the full list, then confirm the change in one sentence. Current list: {json.dumps(ctx.state.get('items') or [])}"
    )


canvas_agent = LlmAgent(
    name="canvas_agent",
    model=LiteLlm(model="openai/gpt-6-luna"),
    instruction=build_instruction,
    tools=[set_items, AGUIToolset()],
)
