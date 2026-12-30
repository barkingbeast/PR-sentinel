from typing import TypedDict

class PRReviewState(TypedDict):
    owner:str
    repo:str
    pull_number:str
    
    files:list
    reviewable_files : list
    reviews:list
    summary:str
    
