# ADDED: these guide pages (chat, sidebar, popup, chat controls, CSS, slots, markdown, headless UI,
# multimodal, voice, threads) show only frontend code and never give an agent. Stand-in: the
# quickstart's own agent (backend/main.py), one copy per page path.
from google.adk.agents import LlmAgent
from google.adk.models.lite_llm import LiteLlm  # CHANGED: no Google key; runs on OpenAI gpt-6-luna via LiteLlm

harness_agent = LlmAgent(  # ADDED
    name="assistant",
    model=LiteLlm(model="openai/gpt-6-luna"),  # CHANGED: no Google key; runs on OpenAI gpt-6-luna via LiteLlm (doc uses gemini-3.8-flash)
    instruction="Be helpful and fun!"
)
