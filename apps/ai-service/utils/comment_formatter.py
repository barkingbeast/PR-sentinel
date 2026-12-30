def format_review_comment(
    reviews
):
    body = (
        "## PR Sentinel Review\n\n"
    )

    total = 0

    for review in reviews:
        findings = review[
            "findings"
        ]

        if not findings:
            continue

        body += (
            f"### "
            f"{review['filename']}\n"
        )

        for finding in findings:
            total += 1

            body += (
                f"- "
                f"[{finding['severity']}] "
                f"{finding['issue']}\n"
            )

        body += "\n"

    body += (
        f"\nTotal Findings: "
        f"{total}"
    )

    return body