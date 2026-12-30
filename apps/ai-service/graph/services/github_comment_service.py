import os

import requests

GITHUB_TOKEN = os.getenv("GITHUB_TOKEN", "")

def post_pr_comment(

    owner,

    repo,

    pull_number,

    body

):

    url = (

        f"https://api.github.com/repos/"

        f"{owner}/{repo}/issues/"

        f"{pull_number}/comments"

    )

    headers = {

        "Authorization":

        f"Bearer {GITHUB_TOKEN}",

        "Accept":

        "application/vnd.github+json"

    }

    response = requests.post(

        url,

        headers=headers,

        json={

            "body": body

        }

    )

    response.raise_for_status()

    return response.json()