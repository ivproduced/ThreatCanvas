# Agents League Submission — ThreatCanvas

## Form Fields

**Track:** Battle #1 - Creative Apps

**Project Name:** ThreatCanvas

**GitHub Username:** ivproduced

**Repository URL:** https://github.com/ivproduced/ThreatCanvas

**Project Description:**
ThreatCanvas is an AI-powered threat modeling tool that transforms plain-English system architecture descriptions into comprehensive, interactive STRIDE threat models. Powered by the GitHub Copilot SDK, it runs a 4-tool agentic pipeline: extracting system components and data flows, performing STRIDE threat analysis with CVSS scoring, building multi-step attack paths (kill chains), and computing an overall risk score. The output is a beautiful interactive ReactFlow graph with trust zone overlays, clickable components revealing threat details, and animated kill chain visualization. Built with Python FastAPI on the backend and React + ReactFlow + Tailwind on the frontend. No security expertise required — describe your system, get actionable findings in seconds.

**Demo Video or Screenshots:** TODO — add link

**Primary Programming Language:** Python

**Key Technologies Used:**
GitHub Copilot SDK (github-copilot-sdk), Copilot CLI (JSON-RPC server mode), Python FastAPI, React 18, ReactFlow, Tailwind CSS, Vite, dagre (graph layout), STRIDE methodology, MITRE ATT&CK mapping, CVSS scoring

**Submission Type:** Individual

**Team Members:** N/A

**Quick Setup Summary:**
```
# Prerequisites: Copilot CLI installed + authenticated, Python 3.11+, Node.js 18+
git clone https://github.com/ivproduced/ThreatCanvas.git && cd ThreatCanvas
cd backend && pip install -r requirements.txt && python main.py &
cd ../frontend && npm install && npm run dev
# Open http://localhost:5173
```

**Technical Highlights:**
The Copilot SDK drives the entire analysis autonomously via 4 custom tools with rich JSON schemas. The agent decides tool invocation order, argument structure, and handles multi-call STRIDE analysis (calling add_stride_threats multiple times to cover all 6 categories). The frontend uses dagre for automatic directed-graph layout with trust zone grouping, animated edge highlighting for kill chain visualization, and custom ReactFlow nodes with severity-colored threat badges. The architecture cleanly separates the AI agent (backend) from visualization (frontend) via a simple REST API.

**Challenges & Learnings:**
The Copilot SDK recently changed to deny-all permissions by default, requiring PermissionHandler.approve_all in session creation. Getting the agent to reliably call all 4 tools in sequence required careful system message engineering and tool descriptions that guide ordering ("Call this FIRST", "Call this LAST"). Dagre layout with trust zone overlays required computing bounding rectangles from node positions after layout — a non-trivial geometry problem for the SVG overlay layer.

**Country/Region:** United States

## Submission Requirements (check all)
- [x] My project meets the track-specific challenge requirements
- [x] My repository includes a comprehensive README.md with setup instructions
- [x] My code does not contain hardcoded API keys or secrets
- [ ] I have included demo materials (video or screenshots) — TODO
- [x] My project is my own work with proper attribution for any third-party code
- [x] I agree to the Code of Conduct
- [x] I have read and agree to the Disclaimer
- [x] My submission does NOT contain any confidential, proprietary, or sensitive information
- [x] I confirm I have the rights to submit this content and grant the necessary licenses
