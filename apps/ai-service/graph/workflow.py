from langgraph.graph import (
    StateGraph,
    START,
    END
)

from graph.state import (
    PRReviewState
)

from graph.nodes import (
    fetch_pr_files,
    review_files,
    aggregate_reviews,
    should_review,
    filter_reviewable_files
)


graph_builder = StateGraph(
    PRReviewState
)

graph_builder.add_node(
    "fetch_pr_files",
    fetch_pr_files
)

graph_builder.add_node(
    "review_files",
    review_files
)

graph_builder.add_node(
    "aggregate_reviews",
    aggregate_reviews
)
graph_builder.add_node(

    "filter_reviewable_files",

    filter_reviewable_files

)

graph_builder.add_edge(
    START,
    "fetch_pr_files"
)

graph_builder.add_edge(
    "fetch_pr_files","filter_reviewable_files"
)
graph_builder.add_conditional_edges(
    "filter_reviewable_files",should_review,{"review":"review_files","skip":END}
)

graph_builder.add_edge(
    "review_files",
    "aggregate_reviews"
)

graph_builder.add_edge(
    "aggregate_reviews",
    END
)

review_graph = (
    graph_builder.compile()
)