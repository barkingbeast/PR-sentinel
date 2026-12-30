import os
import requests


GITHUB_TOKEN = os.getenv(
    "GITHUB_TOKEN"
)


def get_pr_files(
    owner: str,
    repo: str,
    pull_number: int
):
    url = (
        f"https://api.github.com/repos/"
        f"{owner}/{repo}/pulls/"
        f"{pull_number}/files"
    )

    headers = {
        "Accept":
        "application/vnd.github+json"
    }

    if GITHUB_TOKEN:
        headers[
            "Authorization"
        ] = (
            f"Bearer {GITHUB_TOKEN}"
        )

    response = requests.get(
        url,
        headers=headers
    )

    response.raise_for_status()

    return response.json()