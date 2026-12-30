from graph.services.github_service import (

    get_pr_files

)
from graph.services.gemini_service import (

    review_file

)
from utils.comment_formatter import (

    format_review_comment

)

from graph.services.github_comment_service import (

    post_pr_comment

)
def fetch_pr_files(state):
    print("Fetching PR files")

    files = get_pr_files(owner=state["owner"],repo=state["repo"],pull_number=state["pull_number"])
    reviewable_files = []
    for file in files:
        if file.get("patch"):
            reviewable_files.append({
                "filename":file["filename"],
                "patch":file["patch"]
            })
    return {
        "files":reviewable_files
    }
    
def filter_reviewable_files(state):

    print(

        "Filtering reviewable files"

    )

    reviewable = []

    for file in state["files"]:

        filename = file[

            "filename"

        ].lower()

        if (

            filename.endswith(".png")

            or filename.endswith(".jpg")

            or filename.endswith(".jpeg")

            or filename.endswith(".svg")

            or filename.endswith(

                "package-lock.json"

            )

        ):

            continue

        reviewable.append(file)

    return {

        "reviewable_files":

        reviewable

    }
def should_review(state):

    if (

        len(

            state[

                "reviewable_files"

            ]

        )

        == 0

    ):

        return "skip"

    return "review"


def review_files(state):
    print("Reviewing files")

    reviews = []

    for file in state["reviewable_files"]:
        review = review_file(filename=file["filename"],patch=file["patch"])
        reviews.append({
            "filename":file["filename"],
            "patch":file["patch"],
            "findings":review
        })

    return {
        "reviews": reviews
    }


def aggregate_reviews(state):
    print("Aggregating reviews")

    total = len(
        state["reviews"]
    )

    return {
        "summary":
        f"Reviewed {total} files"
    }
def post_review_comment(state):
    print(

        "Posting GitHub comment"

    )

    comment_body = (

        format_review_comment(

            state["reviews"]

        )

    )

    post_pr_comment(

        state["owner"],

        state["repo"],

        state["pull_number"],

        comment_body

    )

    return {}
    
