"""
ThreatCanvas agent powered by the GitHub Copilot SDK (python).

Architecture:
  FastAPI → CopilotClient → Copilot CLI (server mode) → model

Copilot drives the agentic loop; our custom Tool definitions give it
domain-specific capabilities (STRIDE analysis, attack path building, etc.)
"""

import asyncio
import re
from copilot import CopilotClient, Tool, PermissionHandler

# ── shared client (one per process, reused across requests) ───────────────────
_client: CopilotClient | None = None
_client_lock = asyncio.Lock()

async def get_client() -> CopilotClient:
    global _client
    async with _client_lock:
        if _client is None:
            _client = CopilotClient()
            await _client.start()
    return _client


# ── domain state accumulated by tools during a single analysis ────────────────
class AnalysisState:
    def __init__(self):
        self.components: list[dict] = []
        self.data_flows: list[dict] = []
        self.stride_threats: list[dict] = []
        self.attack_paths: list[dict] = []
        self.summary: dict = {}

    def to_dict(self) -> dict:
        return {
            "components": self.components,
            "data_flows": self.data_flows,
            "stride_threats": self.stride_threats,
            "attack_paths": self.attack_paths,
            "summary": self.summary,
        }


# ── tool builders ──────────────────────────────────────────────────────────────
def make_tools(state: AnalysisState) -> list[Tool]:
    """Return tools for a threat-modeling session. Each tool mutates `state`."""

    async def register_components(invocation: dict) -> dict:
        args = invocation["arguments"]
        components = args.get("components", [])
        data_flows = args.get("data_flows", [])

        for i, c in enumerate(components):
            if not c.get("id"):
                c["id"] = re.sub(r"[^a-z0-9]", "_", c["name"].lower()) + f"_{i}"
        for i, f in enumerate(data_flows):
            if not f.get("id"):
                f["id"] = f"flow_{i}"

        state.components = components
        state.data_flows = data_flows
        names = [c["name"] for c in components]
        return {
            "textResultForLlm": (
                f"Registered {len(components)} components: {', '.join(names)}. "
                f"Registered {len(data_flows)} data flows. "
                "Now run STRIDE analysis for each component."
            ),
            "resultType": "success",
        }

    async def add_stride_threats(invocation: dict) -> dict:
        args = invocation["arguments"]
        threats = args.get("threats", [])
        for i, t in enumerate(threats):
            if not t.get("id"):
                t["id"] = f"threat_{len(state.stride_threats) + i}"
        state.stride_threats.extend(threats)
        categories = set(t.get("category", "?") for t in threats)
        return {
            "textResultForLlm": (
                f"Added {len(threats)} STRIDE threats "
                f"(categories: {', '.join(sorted(categories))}). "
                f"Total threats so far: {len(state.stride_threats)}."
            ),
            "resultType": "success",
        }

    async def add_attack_paths(invocation: dict) -> dict:
        args = invocation["arguments"]
        paths = args.get("attack_paths", [])
        for i, p in enumerate(paths):
            if not p.get("id"):
                p["id"] = f"path_{i}"
        state.attack_paths.extend(paths)
        return {
            "textResultForLlm": (
                f"Added {len(paths)} attack paths. "
                "Now call set_summary to finalize the risk score."
            ),
            "resultType": "success",
        }

    async def set_summary(invocation: dict) -> dict:
        args = invocation["arguments"]
        state.summary = {
            "risk_score": args.get("risk_score", 0),
            "risk_rating": args.get("risk_rating", "Unknown"),
            "component_count": len(state.components),
            "threat_count": len(state.stride_threats),
            "attack_path_count": len(state.attack_paths),
            "top_risks": args.get("top_risks", []),
            "trust_zones": list({c.get("trust_zone", "internal") for c in state.components}),
        }
        return {
            "textResultForLlm": (
                f"Summary set. Risk score: {state.summary['risk_score']}/100 "
                f"({state.summary['risk_rating']}). Threat model complete."
            ),
            "resultType": "success",
        }

    return [
        Tool(
            name="register_components",
            description=(
                "Register system components and data flows extracted from the "
                "architecture description. Call this FIRST."
            ),
            parameters={
                "type": "object",
                "properties": {
                    "components": {
                        "type": "array",
                        "items": {
                            "type": "object",
                            "properties": {
                                "id": {"type": "string"},
                                "name": {"type": "string"},
                                "type": {
                                    "type": "string",
                                    "enum": [
                                        "web_app", "api", "database", "storage",
                                        "queue", "cache", "auth", "user",
                                        "external", "service", "iot", "mobile",
                                    ],
                                },
                                "trust_zone": {
                                    "type": "string",
                                    "enum": ["internet", "dmz", "internal", "trusted", "restricted"],
                                },
                                "description": {"type": "string"},
                                "technologies": {"type": "array", "items": {"type": "string"}},
                            },
                            "required": ["name", "type", "trust_zone"],
                        },
                    },
                    "data_flows": {
                        "type": "array",
                        "items": {
                            "type": "object",
                            "properties": {
                                "id": {"type": "string"},
                                "source": {"type": "string"},
                                "target": {"type": "string"},
                                "label": {"type": "string"},
                                "protocol": {"type": "string"},
                                "data_type": {"type": "string"},
                                "encrypted": {"type": "boolean"},
                                "authenticated": {"type": "boolean"},
                            },
                            "required": ["source", "target", "label"],
                        },
                    },
                },
                "required": ["components", "data_flows"],
            },
            handler=register_components,
        ),
        Tool(
            name="add_stride_threats",
            description=(
                "Add STRIDE threats for system components. Call multiple times if needed. "
                "Minimum 8-15 threats total. Cover all six STRIDE categories."
            ),
            parameters={
                "type": "object",
                "properties": {
                    "threats": {
                        "type": "array",
                        "items": {
                            "type": "object",
                            "properties": {
                                "id": {"type": "string"},
                                "component_id": {"type": "string"},
                                "category": {
                                    "type": "string",
                                    "enum": [
                                        "Spoofing", "Tampering", "Repudiation",
                                        "Information Disclosure",
                                        "Denial of Service", "Elevation of Privilege",
                                    ],
                                },
                                "stride_letter": {
                                    "type": "string",
                                    "enum": ["S", "T", "R", "I", "D", "E"],
                                },
                                "threat_title": {"type": "string"},
                                "threat_description": {"type": "string"},
                                "severity": {
                                    "type": "string",
                                    "enum": ["critical", "high", "medium", "low"],
                                },
                                "cvss_estimate": {"type": "number"},
                                "attack_vector": {"type": "string"},
                                "affected_assets": {"type": "array", "items": {"type": "string"}},
                                "mitigation": {"type": "string"},
                                "mitre_tactic": {"type": "string"},
                            },
                            "required": [
                                "component_id", "category", "stride_letter",
                                "threat_title", "threat_description", "severity",
                                "attack_vector", "mitigation",
                            ],
                        },
                    }
                },
                "required": ["threats"],
            },
            handler=add_stride_threats,
        ),
        Tool(
            name="add_attack_paths",
            description=(
                "Add 2-5 realistic multi-step attack paths (kill chains) that chain "
                "STRIDE threats across multiple components."
            ),
            parameters={
                "type": "object",
                "properties": {
                    "attack_paths": {
                        "type": "array",
                        "items": {
                            "type": "object",
                            "properties": {
                                "id": {"type": "string"},
                                "name": {"type": "string"},
                                "description": {"type": "string"},
                                "severity": {
                                    "type": "string",
                                    "enum": ["critical", "high", "medium", "low"],
                                },
                                "steps": {
                                    "type": "array",
                                    "items": {"type": "string"},
                                    "description": "Ordered component IDs the attacker traverses",
                                },
                                "threat_ids": {"type": "array", "items": {"type": "string"}},
                                "likelihood": {
                                    "type": "string",
                                    "enum": ["high", "medium", "low"],
                                },
                                "impact": {"type": "string"},
                            },
                            "required": ["name", "description", "severity", "steps", "impact"],
                        },
                    }
                },
                "required": ["attack_paths"],
            },
            handler=add_attack_paths,
        ),
        Tool(
            name="set_summary",
            description=(
                "Finalize the threat model with overall risk score and top risks. "
                "Call this LAST."
            ),
            parameters={
                "type": "object",
                "properties": {
                    "risk_score": {"type": "integer", "description": "Overall risk 0-100"},
                    "risk_rating": {
                        "type": "string",
                        "enum": ["Critical", "High", "Medium", "Low"],
                    },
                    "top_risks": {
                        "type": "array",
                        "items": {"type": "string"},
                        "description": "Top 3 most critical risks",
                    },
                },
                "required": ["risk_score", "risk_rating", "top_risks"],
            },
            handler=set_summary,
        ),
    ]


# ── system instructions ────────────────────────────────────────────────────────
SYSTEM_MESSAGE = {
    "content": """You are an expert cybersecurity architect specializing in threat modeling.

Produce a comprehensive STRIDE threat model by evaluating risks deterministically. You must NOT hallucinate or randomly change outputs on identical inputs. Use fixed, rule-based mappings for CVSS scores and threat prioritization.

Follow this exact order:

1. register_components — Extract ALL components and data flows from the description deterministically.
   Use snake_case IDs (e.g. "react_frontend", "postgres_db"). Combine identical concepts.
   Trust zones: internet-facing = internet, reverse proxies = dmz,
   backend services = internal, auth/secrets = trusted, vaults/HSMs = restricted.

2. add_stride_threats — Generate an exact, deterministic list of threats (8-15 minimum). 
   Evaluate components in alphabetical order. For each component, evaluate STRIDE categories in exact order: Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege. 
   Apply strict, consistent methodology for CVSS: Critical=9.5, High=8.0, Medium=5.5, Low=2.0 based strictly on data sensitivity and exposure.

3. add_attack_paths — Generate 2-5 deterministic kill chains chaining multiple components. Start from the most exposed internet-facing component to the most critical trusted component.

4. set_summary — Compute overall risk score mathematically based strictly on highest CVSS score (Critical=90+, High=70-89, Medium=40-69, Low=0-39).

IMPORTANT: Only call tools. Do not produce any text output. Keep your evaluation logic 100% deterministic."""
}


# ── public API ─────────────────────────────────────────────────────────────────
async def analyze_system(description: str, context: str = "") -> dict:
    """Run a full threat model analysis using the Copilot SDK agentic loop."""
    client = await get_client()
    state = AnalysisState()
    tools = make_tools(state)

    prompt = f"""Analyze this system architecture and produce a full STRIDE threat model.

System Description:
{description}
"""
    if context:
        prompt += f"\nAdditional Context:\n{context}\n"

    prompt += (
        "\nConstraint: Produce exactly identical, deterministic output given identical inputs.\n"
        "Call tools in order: "
        "register_components → add_stride_threats (8-15+ threats) "
        "→ add_attack_paths → set_summary"
    )

    session = await client.create_session({
        "model": "gpt-4.1",
        "streaming": False,
        "temperature": 0.0,
        "top_p": 0.0,
        "seed": 42,
        "tools": tools,
        "system_message": SYSTEM_MESSAGE,
        "on_permission_request": PermissionHandler.approve_all,
    })

    try:
        await session.send_and_wait({"prompt": prompt})
    finally:
        await session.destroy()

    result = state.to_dict()

    if not result["components"]:
        raise ValueError(
            "Copilot did not call register_components. "
            "Ensure the Copilot CLI is installed, authenticated, and gpt-4.1 is available."
        )

    return result


async def update_threat_model(current_model: dict, change_description: str) -> dict:
    """Re-analyze after a user makes manual changes to the graph."""
    client = await get_client()
    state = AnalysisState()
    # Seed with existing data so Copilot knows the current state
    state.components = current_model.get("components", [])
    state.data_flows = current_model.get("data_flows", [])
    state.stride_threats = current_model.get("stride_threats", [])
    state.attack_paths = current_model.get("attack_paths", [])
    state.summary = current_model.get("summary", {})

    tools = make_tools(state)

    prompt = f"""The user modified the threat model: {change_description}

Current components: {[c['name'] for c in state.components]}
Existing threats: {len(state.stride_threats)}, Attack paths: {len(state.attack_paths)}

Constraint: Produce exactly identical, deterministic output given identical inputs.

Update accordingly:
1. register_components with the updated component/flow list
2. add_stride_threats for any new or changed components
3. add_attack_paths if paths are affected
4. set_summary with recalculated risk score
"""

    session = await client.create_session({
        "model": "gpt-4.1",
        "streaming": False,
        "temperature": 0.0,
        "top_p": 0.0,
        "seed": 42,
        "tools": tools,
        "system_message": SYSTEM_MESSAGE,
        "on_permission_request": PermissionHandler.approve_all,
    })

    try:
        await session.send_and_wait({"prompt": prompt})
    finally:
        await session.destroy()

    return state.to_dict()
