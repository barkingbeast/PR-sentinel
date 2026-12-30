import os
import json
from google import genai


client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY", "")
)


def review_file(
    filename: str,
    patch: str
):
    prompt = f"""

You are a senior software engineer.

Review this pull request diff.

File:

{filename}

Return ONLY valid JSON.

Format:

[

  {

  "severity": "high",

  "issue": "Authorization bypass",

  "suggestion":

  "Validate ownership",

  "code_snippet":

  "return userData",

  "proposed_fix":

  "if (!user) return null;"

}

]

Rules:

- Return a JSON array.

- Return [] if no issues exist.

- Do not include markdown.

- Do not include explanations.

- Do not wrap JSON in code blocks.

Diff:

{patch}

"""

    response = (
        client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt
        )
    )

    try:
        return json.loads(response.text)
    except Exception:
        return []