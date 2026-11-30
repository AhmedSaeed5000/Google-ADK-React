# ADDED: these guide pages (chat, sidebar, popup, chat controls, CSS, slots, markdown, headless UI,
# multimodal, voice, threads) show only frontend code and never give an agent. Stand-in: the
# quickstart's own agent (backend/main.py), one copy per page path.
from google.adk.agents import LlmAgent

harness_agent = LlmAgent(  # ADDED
    name="assistant",
    model="gemini-3.1-flash-lite",  # CHANGED: cheapest Gemini for cost while building (doc uses gemini-3.8-flash)
    instruction="Be helpful and fun!"
)
