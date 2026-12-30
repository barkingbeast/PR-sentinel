from fastapi import FastAPI
from pydantic import BaseModel
from graph.workflow import (review_graph)


app = FastAPI()


class ReviewRequest(BaseModel):
    owner:str
    repo:str
    pull_number:int
    
@app.get("/")
def root():
    return{
        "message":"PR Sentinel AI service"
    }
    
@app.post("/review")
def review_pr(request: ReviewRequest):
    result = review_graph.invoke(
        {
            "owner":request.owner,
            "repo":request.repo,
            "pull_number":request.pull_number,
            "files":[],
            "reviews":[],
            "summary":""
        }
    )
    return result