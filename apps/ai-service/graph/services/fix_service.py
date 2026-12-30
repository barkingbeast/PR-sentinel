import json

from services.gemini_service import (
    model
)


def generate_fix(
    issue,
    code_snippet
):
    prompt = f"""
You are a senior software engineer.

Issue:
{issue}

Code:
{code_snippet}

Return ONLY valid JSON:

{{
  "proposed_fix":
  "fixed code here"
}}
"""

    response = (
        model.generate_content(
            prompt
        )
    )

    try:
        return json.loads(
            response.text
        )

    except Exception:
        return {
            "proposed_fix":
            ""
        }