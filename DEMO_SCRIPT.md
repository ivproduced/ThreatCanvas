# ThreatCanvas Demo Video Script
**Target Length:** 1.5 - 2 Minutes
**Tone:** Fast-paced, professional, highlighting the developer experience and AI capabilities.

## Scene 1: The Problem (0:00 - 0:15)
*   **Visual [0:00 - 0:05]:** Camera positioned naturally on you (the presenter) looking directly into the lens.
*   **Voiceover:** "Hi, I'm [Your Name], and I built ThreatCanvas for the Microsoft Agents League Hackathon."
*   **Visual [0:05 - 0:10]:** Quick screen recording of a developer staring at an empty diagramming tool or tangled whiteboard, looking blocked.
*   **Voiceover:** "The hardest part of security is seeing the big picture before the code is even written. Threat modeling is critical, but it's usually slow, manual, and painful."
*   **Visual [0:10 - 0:15]:** Cut to the sleek ThreatCanvas landing page. The camera slowly pans across our custom Art Deco "System Canvas" input UI. 
*   **Voiceover:** "Enter ThreatCanvas. A fully automated, deterministic threat modeling architecture powered by the GitHub Copilot Agentic SDK."

## Scene 2: The Input (0:15 - 0:35)
*   **Visual:** Zoom in on the "System Canvas" input area.
*   **Action:** The user clicks the "SaaS Platform" preset button. The text area populates with architecture details (React frontend, Node.js API, PostgreSQL).
*   **Action:** The user clicks the "+ Additional Context" expander and types: "Must be SOC2 Type II compliant."
*   **Voiceover:** "You just describe your system in plain text. Whether it's a simple CRUD app or a complex IoT deployment. You can even pass compliance context."
*   **Action:** User clicks the bold "GENERATE THREAT MODEL" button. A loading spinner appears: "Commencing Analysis..."

## Scene 3: The magic (0:35 - 1:00)
*   **Visual:** Show a brief, quick cut of the `backend/agent.py` code, explicitly highlighting the Pydantic tool schemas (`register_components`, `add_stride_threats`).
*   **Voiceover:** "Behind the scenes, we aren't just using chat completion. The GitHub Copilot SDK orchestrates a multi-step agent loop, strictly bound to Pydantic schemas, forcing the model to adhere to the STRIDE cybersecurity framework."
*   **Action:** Smash cut back to the UI. The ThreatGraph instantly renders in the browser. The camera sweeps across the generated graph showing the component nodes (React, API, Postgres) snapped onto dynamic Trust Zones (Internet, DMZ, Internal).

## Scene 4: Interactive Analysis (1:00 - 1:25)
*   **Visual:** Show the interactive graph, emphasizing the custom Art Deco nodes and sweeping edges.
*   **Action:** User clicks on the "Node.js API" component node.
*   **Action:** The right-hand "Element Analysis" panel slides in smoothly.
*   **Voiceover:** "ThreatCanvas instantly maps your physical topology and calculates cross-boundary vulnerabilities."
*   **Action:** Scroll down the Element Analysis panel, highlighting the color-coded STRIDE badges (Spoofing, Tampering, etc.) and mitigation strategies.
*   **Voiceover:** "Every component is analyzed for STRIDE threats, generating CVSS-estimated severity scores and actionable mitigation protocols based on real-world MITRE ATT&CK patterns."

## Scene 5: Attack Paths & Kill Chains (1:25 - 1:45)
*   **Visual:** Pan down to the "Summary Bar" at the bottom of the screen.
*   **Action:** User clicks on an active Attack Path button in the bottom bar (e.g., "Database Exfiltration").
*   **Action:** The screen graph updates instantly. The specific edges involved in the path light up with dashed, pulsing ruby-red animations. The right panel switches to "Breach Sequence" mode.
*   **Voiceover:** "But components don't exist in a vacuum. ThreatCanvas simulates multi-step Kill Chains. If an attacker breaches the frontend, how far can they get?"
*   **Action:** The user scrolls through the numbered "Kill Chain Steps" in the right panel.
*   **Voiceover:** "We dynamically trace the blast radius, showing you exactly where the attack cascade happens."

## Scene 6: Outro (1:45 - 2:00)
*   **Visual:** Pull out to show the full dashboard: The summary bar pulsing at the bottom, the active attack path glowing, and the detailed breakdown on the right.
*   **Voiceover:** "Threat Modeling doesn’t have to be a bottleneck anymore. Give your security teams the ultimate head start."
*   **Action:** Fade to black with the ThreatCanvas logo and subtitle text: "ThreatCanvas. Built for the Microsoft Agents League."
*   **Voiceover:** "This is ThreatCanvas, built with the GitHub Copilot SDK for the Microsoft Agents League Hackathon."
