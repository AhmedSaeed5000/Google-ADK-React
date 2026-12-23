# ADDED: the Reasoning pages (generative-ui/reasoning, custom-look-and-feel/reasoning-messages) show
# no agent file. Their Code tab's shared_chat.py has `build_thinking_chat_agent` (Gemini with
# include_thoughts) for reasoning demos, but never shows it being called; name and instruction below
# are the harness's.
from agents.shared_chat import DEFAULT_MODEL, build_thinking_chat_agent

reasoning_agent = build_thinking_chat_agent(  # ADDED
    name="ReasoningAgent",
    instruction="You are a helpful assistant. Think step by step before answering.",
)

# HARNESS: the reasoning agent runs on the doc's own Gemini model (DEFAULT_MODEL, GOOGLE_API_KEY), not
# the harness's OpenAI swap in get_model(): include_thoughts is a Gemini setting, and gpt-6-luna over
# Chat Completions returns no reasoning text, so the Reasoning pages showed none (2026-12-21).
reasoning_agent.model = DEFAULT_MODEL
