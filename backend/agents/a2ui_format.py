# ADDED: the Fixed Schema A2UI agent imports `from agents.a2ui_format import inference_format, validate_format`,
# but neither the page nor its Code tab shows that module. Stand-in with the two names it uses: a context
# variable holding the run's format (left at "direct_json": nothing on the page says how the frontend's
# `a2ui.inferenceFormat` property reaches it) and a validator for the two values the page knows.
from contextvars import ContextVar

inference_format: ContextVar[str] = ContextVar("inference_format", default="direct_json")  # ADDED


def validate_format(value: str) -> None:  # ADDED
    if value not in ("express", "direct_json"):
        raise ValueError(f"unknown A2UI inference format: {value!r}")
