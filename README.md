🚀 PR Sentinel

AI-Powered Pull Request Review Platform

Review → Approve → Generate Fix → Suggest Changes

PR Sentinel is an AI-powered pull request review platform that automatically analyzes GitHub pull requests, identifies code quality and security issues, generates actionable findings, proposes fixes and enables human-in-the-loop approval workflows.

Built using LangGraph, Gemini, FastAPI, BullMQ, Redis, MongoDB, Express.js, and Next.js.

⸻

✨ Features

🤖 AI Code Review

* Automated pull request analysis
* Security issue detection
* Code quality review
* Structured AI findings
* Repository-aware review workflow

🧠 LangGraph Workflow Engine

* Stateful AI workflows
* Multi-step review pipeline
* Conditional execution
* Extensible agent architecture

⚡ Asynchronous Processing

* GitHub Webhooks
* BullMQ Queues
* Redis Workers

Ensures pull request reviews run asynchronously without blocking application requests.

📊 Review Dashboard

* View review runs
* Inspect findings
* Track review status
* Manage approvals
* Generate fixes
* Post GitHub suggestions

👨‍💻 Human-in-the-Loop Approval

Developers remain in control.

* Approve findings
* Reject findings
* Control AI-generated fixes
* Prevent unsafe automated actions

🔧 AI Fix Generation

Generate proposed fixes for approved findings.

* Context-aware code suggestions
* Structured fix generation
* GitHub-ready suggestions

💬 GitHub Integration

* Automated PR review comments
* Review summaries
* AI-generated suggestions

⸻

🏗️ Architecture

                   GitHub Pull Request
                            │
                            ▼
                     GitHub Webhook
                            │
                            ▼
                     Express Backend
                            │
                            ▼
                      BullMQ Queue
                            │
                            ▼
                          Redis
                            │
                            ▼
                         Worker
                            │
                            ▼
                     FastAPI Service
                            │
                            ▼
                        LangGraph
                            │
                            ▼
                          Gemini
                            │
                            ▼
                        MongoDB
                            │
                            ▼
                    Next.js Dashboard
                            │
                            ▼
                     GitHub Comments

⸻

🧠 AI Workflow

Fetch PR Files
       │
       ▼
Filter Reviewable Files
       │
       ▼
Review Files
       │
       ▼
Generate Findings
       │
       ▼
Post GitHub Review Comment
       │
       ▼
Store Results
       │
       ▼
Human Approval
       │
       ▼
Generate Fix
       │
       ▼
Post GitHub Suggestion

⸻

🔍 Example Finding

{
  "severity": "high",
  "issue": "Authorization bypass",
  "code_snippet": "return userData",
  "approval_status": "approved",
  "proposed_fix": "if (!user) return null;"
}

⸻

🛠️ Tech Stack

Frontend

* Next.js
* React
* TypeScript
* Axios

Backend

* Node.js
* Express.js
* MongoDB
* Mongoose

AI Service

* FastAPI
* LangGraph
* Google Gemini

Infrastructure

* Redis
* BullMQ
* GitHub Webhooks

⸻

🔥 Engineering Challenges Solved

Structured LLM Outputs

Converted Gemini responses from unstructured text into machine-readable JSON.

Before:
LLM → Text
After:
LLM → Structured Findings

⸻

Hallucination Mitigation

Instead of trusting AI-generated line numbers:

LLM
 ↓
Code Snippet
 ↓
Patch Resolver
 ↓
Actual Line Number

This significantly improves reliability when generating GitHub review comments.

⸻

Human-in-the-Loop AI

Developers remain in control of the review process.

Finding
   ↓
Pending
   ↓
Approved → Generate Fix
   ↓
Rejected → Stop

⸻

Distributed Architecture

PR Sentinel uses queues and workers to separate request handling from AI processing.

Webhook
   ↓
Queue
   ↓
Worker
   ↓
AI Service

This improves scalability and fault tolerance.

⸻

🎯 Why PR Sentinel?

Most AI review tools stop here:

Issue Found
      ↓
Comment Posted

PR Sentinel continues:

Issue Found
      ↓
Human Approval
      ↓
AI Fix Generation
      ↓
GitHub Suggestion

This enables a practical and developer-friendly AI review workflow.

⸻

🚀 Local Setup

Clone Repository

git clone <repo-url>
cd pr-sentinel

⸻

Backend

cd backend
npm install
npm run dev

⸻

AI Service

cd ai-service
pip install -r requirements.txt
uvicorn main:app --reload

⸻

Frontend

cd frontend
npm install
npm run dev

⸻

🔑 Environment Variables

GITHUB_TOKEN=
GEMINI_API_KEY=
MONGODB_URI=
REDIS_HOST=
REDIS_PORT=

⸻

📈 Future Roadmap

Phase 2

* LangGraph Interrupt & Resume
* Durable Workflow Checkpointing
* Inline GitHub Review Comments

Phase 3

* Automated Patch Creation
* GitHub Fix Application
* Multi-Agent Review System

Phase 4

* Docker Sandbox Validation
* Automated Testing
* Lint Verification
* Safe Auto-Merge

⸻

🤝 Contributing

Contributions, issues, and feature requests are welcome.

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Open a Pull Request

⸻

📄 License

Licensed under the MIT License.

⸻

👨‍💻 Author

Arya Kumbhar

Built as a full-stack AI engineering project demonstrating:

* Agentic Workflows
* AI Code Review
* Human-in-the-Loop Systems
* Distributed Architectures
* Workflow Orchestration
* Production-Grade AI Application Design

⸻

⭐ If you found this project interesting, consider starring the repository.
