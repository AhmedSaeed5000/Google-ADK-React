# ADDED: the Reasoning pages (generative-ui/reasoning, custom-look-and-feel/reasoning-messages) show
# no agent file. Their Code tab's shared_chat.py has `build_thinking_chat_agent` (Gemini with
# include_thoughts) for reasoning demos, but never shows it being called; name and instruction below
# are the harness's.
from agents.shared_chat import build_thinking_chat_agent

reasoning_agent = build_thinking_chat_agent(  # ADDED
    name="ReasoningAgent",
    instruction="You are a helpful assistant. Think step by step before answering.",
)
