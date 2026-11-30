# ADDED: shared_chat.py (Code tab) imports `agents._header_forwarding.install_httpx_hook`, which no page
# shows. It is only called when GOOGLE_GEMINI_BASE_URL points at a proxy; this harness never sets it.
def install_httpx_hook(_model) -> None:  # ADDED
    return None
