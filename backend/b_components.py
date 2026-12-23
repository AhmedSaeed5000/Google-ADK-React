# ADDED: an ADK agent for the Components and surfaces pages (generative-ui/components/*). Those pages
# publish only a TanStack AI built-in agent and say "Your runtime needs no change ... Your agent must
# pass the run's tools and context to its model". They never show how an ADK agent does that, and
# the quickstart agent (main.py) does neither (FINDINGS.md #20-#25, #27):
#   - tools: ag-ui-adk declares the run's frontend tools (here the runtime's `render_ui`) to the
#     model only through an AGUIToolset() placeholder; without one it logs "Frontend tools
#     ['render_ui'] ... will not be declared to the model".
#   - context: the runtime sends the render_ui guide (components, props, how to call render_ui) as a
#     context entry; ag-ui-adk stores context in session state (`_ag_ui_context`) and nothing puts
#     it in the prompt.
# Both pieces below are copied from other ADK doc pages, not from the Components pages:
#   - AGUIToolset() + stop_on_terminal_text: google-adk/generative-ui/tool-based (b_tool_based.py).
#   - render_context / build_instruction (InstructionProvider): google-adk/agent-app-context, step 2.
# Served on 8193 at /components (group_b.py); runtime name `components-adk` (frontend/harness/agents-b.ts).
# Markdown mode always uses it; the other pages only with `?agent=adk` (default: the quickstart agent `my_agent`).
import json

from ag_ui_adk import AGUIToolset, CONTEXT_STATE_KEY
from google.adk.agents import LlmAgent
from google.adk.agents.readonly_context import ReadonlyContext
from google.adk.models.lite_llm import LiteLlm  # CHANGED: no Google key; runs on OpenAI gpt-6-luna via LiteLlm

from b_tool_based import stop_on_terminal_text  # Doc: generative-ui/tool-based, verbatim

# ADDED: the Components page's own system prompt (its TanStack agent, step 2), as the base instruction.
BASE_INSTRUCTION = "You are a helpful assistant. When a visual answer helps, render it with generative UI."


# Doc: google-adk/agent-app-context, step 2 (render_context), verbatim.
def render_context(state) -> str:
    """Turn the entries the frontend sent into prompt text."""
    entries = state.get(CONTEXT_STATE_KEY) or []
    if not entries:
        return "The page sent no context entries."

    blocks = []
    for entry in entries:
        description = entry.get("description", "(no description)")
        value = entry.get("value", "")
        # `value` arrives already JSON-encoded as a string. Anything else is encoded
        # here so a dict never reaches the prompt as a Python repr.
        if not isinstance(value, str):
            value = json.dumps(value, ensure_ascii=False)
        blocks.append(f"### {description}\n{value}")
    return "\n\n".join(blocks)


# Doc: google-adk/agent-app-context, step 2 (build_instruction), verbatim.
def build_instruction(ctx: ReadonlyContext) -> str:
    return f"{BASE_INSTRUCTION}\n\n## Context from the page\n\n{render_context(ctx.state)}\n"


agent = LlmAgent(
    name="components_agent",
    model=LiteLlm(model="openai/gpt-6-luna"),  # CHANGED: no Google key; runs on OpenAI gpt-6-luna via LiteLlm
    instruction=build_instruction,  # ADDED: the run's context (the render_ui guide) into the prompt
    tools=[AGUIToolset()],  # ADDED: the run's frontend tools (render_ui) declared to the model
    after_model_callback=stop_on_terminal_text,
)
