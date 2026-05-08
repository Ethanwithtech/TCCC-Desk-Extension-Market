# Best Practices: Integrating TCCC Voice AI Agent into Your CRM with CodeBuddy

> **What You'll Achieve**: Integrate Tencent Cloud Contact Center (TCCC) Voice AI Agent capabilities into your own CRM platform — including IVR voice navigation, AI-powered phone support, and human agent handoff. Using CodeBuddy's Plan Mode, you'll go from concept to a live, deployable demo that your team or clients can experience firsthand.

This guide is designed to be **adaptive to your specific CRM and business context**. Rather than prescribing a fixed solution, it walks you through a framework for building a Voice AI integration that fits *your* system, *your* customers, and *your* industry. Whether you already have a CRM in place or are starting fresh, CodeBuddy's Plan Mode will help you break down the work and execute it step by step.

---

## Table of Contents

1. [Who This Guide Is For](#1-who-this-guide-is-for)
2. [What TCCC Voice AI Can Do](#2-what-tccc-voice-ai-can-do)
3. [How CodeBuddy Plan Mode Works](#3-how-codebuddy-plan-mode-works)
4. [Architecture: Mapping Voice AI to Your CRM](#4-architecture-mapping-voice-ai-to-your-crm)
5. [Phase 1: Assess Your CRM and Define Goals](#5-phase-1-assess-your-crm-and-define-goals)
6. [Phase 2: Build the Voice AI Layer with Plan Mode](#6-phase-2-build-the-voice-ai-layer-with-plan-mode)
7. [Phase 3: Design Your AI Agent Prompt](#7-phase-3-design-your-ai-agent-prompt)
8. [Phase 4: Build the Call Simulation Experience](#8-phase-4-build-the-call-simulation-experience)
9. [Phase 5: Connect Analytics and Reporting](#9-phase-5-connect-analytics-and-reporting)
10. [Phase 6: Deploy and Share](#10-phase-6-deploy-and-share)
11. [Phase 7: Go Live with Real TCCC](#11-phase-7-go-live-with-real-tccc)
12. [AI Agent Prompt Framework](#12-ai-agent-prompt-framework)
13. [Industry Prompt Templates](#13-industry-prompt-templates)
14. [Troubleshooting](#14-troubleshooting)
15. [Resources](#15-resources)

---

## 1. Who This Guide Is For

This guide is for **developers, solution architects, and technical partners** who want to integrate TCCC Voice AI capabilities into a CRM or customer service platform. It's particularly useful if you:

- Already have a CRM system (Salesforce, HubSpot, a custom-built platform, or anything else) and want to add AI-powered voice support
- Are building a new customer engagement platform and want Voice AI from day one
- Need to create a compelling demo to show your clients how TCCC Voice AI would work in their environment
- Want to understand the integration patterns before committing to a full production deployment

**What you do NOT need:**
- A specific CRM platform — this guide works with any system
- A TCCC account — the demo simulation runs entirely client-side; real TCCC is optional (Phase 7)
- Backend infrastructure — the demo deploys as a static site for zero-cost hosting

---

## 2. What TCCC Voice AI Can Do

Before building, it helps to understand the TCCC capabilities you'll be integrating. Here's a quick overview of what Tencent Cloud Contact Center provides:

### Core Capabilities

| Capability | What It Does | How You'll Use It |
|-----------|-------------|-------------------|
| **IVR Flow Engine** | Visual drag-and-drop call routing with modules: Welcome, ASR Navigation, Collect Digits, API Callback, Transfer to Agent, Satisfaction Survey | Design the call flow your customers experience |
| **ASR Navigation** | AI-powered speech recognition that understands caller intent in natural language (not just "press 1 for...") | Replace old DTMF menus with conversational AI |
| **AI Agent** | LLM-powered voice agent that can hold multi-turn conversations, look up data via API, and resolve issues autonomously | Handle routine inquiries without human agents |
| **Skill Group Routing** | Route calls to the right team (Sales, Support, Billing, VIP) based on AI classification or caller selection | Ensure complex issues reach the right specialist |
| **Human Agent Handoff** | Seamless transfer from AI to human with full conversation context preserved | Escalate when AI can't resolve the issue |
| **CDR Data Push** | Webhook-based system that pushes call detail records to your CRM — duration, transcripts, transfer events, satisfaction ratings, recording URLs | Keep your CRM updated with every call |
| **Web SDK** | Client-side JavaScript SDK for embedding call handling directly into your web application | Add real-time call handling to your CRM UI |

### Integration Options

TCCC offers two integration paths:

1. **SDK Integration** (fastest — as quick as 1 day): Embed the TCCC Web SDK into your frontend for immediate call handling capabilities
2. **API Integration** (deepest customization): Use TCCC's RESTful APIs for full control over call flows, data, and business logic

This guide helps you build a simulation of these capabilities first, then connect to the real TCCC service when you're ready.

---

## 3. How CodeBuddy Plan Mode Works

CodeBuddy's **Plan Mode** is the key to efficient development in this guide. Unlike simple chat-based coding, Plan Mode follows a structured "plan first, execute second" workflow that's ideal for building multi-component features like Voice AI integration.

### The Plan Mode Workflow

```
You describe what you want to build
        │
        ▼
┌───────────────────────────┐
│  CodeBuddy analyzes your  │
│  codebase and creates a   │
│  detailed task plan        │
└─────────────┬─────────────┘
              │
              ▼
┌───────────────────────────┐
│  You review the plan:     │
│  ✓ Approve  ✗ Modify      │
└─────────────┬─────────────┘
              │
              ▼
┌───────────────────────────┐
│  CodeBuddy executes:      │
│  - Reads existing files   │
│  - Creates new components │
│  - Modifies code          │
│  - Runs environment checks│
└───────────────────────────┘
```

### Why Plan Mode for Voice AI Integration

Building a Voice AI layer touches multiple parts of your application — UI components, data models, state management, mock data, and configuration panels. Plan Mode excels here because:

- **It understands your existing codebase** — Plan Mode reads your files before proposing changes, so it won't break what you already have
- **It creates a task checklist** — You can see exactly what will be created or modified before any code is written
- **It handles cross-file changes** — A single Plan Mode session can create new components, update types, modify routing, and add mock data all at once
- **You stay in control** — Review and approve the plan, or adjust the scope before execution

### How to Activate Plan Mode

In CodeBuddy (VS Code or JetBrains), switch to **Plan** mode in the chat input area. Then describe your task. CodeBuddy will generate a plan, wait for your approval, and then execute.

> **Tip**: Throughout this guide, we provide **Plan Mode prompts** — detailed descriptions you can paste directly into CodeBuddy. Each prompt is designed to give CodeBuddy enough context to generate a comprehensive plan for that development phase.

---

## 4. Architecture: Mapping Voice AI to Your CRM

Every CRM is different, but the Voice AI integration layer follows a common pattern. Here's how to think about the architecture:

```
┌─────────────────────────────────────────────────────────────┐
│                      YOUR CRM PLATFORM                       │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐    │
│  │              Your Existing CRM Features               │    │
│  │  (Customers, Tickets, Orders, Contacts, etc.)         │    │
│  └──────────────────────────────────────────────────────┘    │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐    │
│  │           NEW: Voice AI Integration Layer              │    │
│  │                                                        │    │
│  │  ┌─────────────┐  ┌──────────────┐  ┌─────────────┐  │    │
│  │  │ AI Config   │  │ Call          │  │ Voice       │  │    │
│  │  │ Panel       │  │ Simulation   │  │ Analytics   │  │    │
│  │  └─────────────┘  └──────────────┘  └─────────────┘  │    │
│  └──────────────────────────────────────────────────────┘    │
└───────────────────────────┬─────────────────────────────────┘
                            │
                            │  (Phase 7: Real Integration)
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                 Tencent Cloud Contact Center (TCCC)           │
│                                                               │
│  ┌───────────┐  ┌──────────┐  ┌───────────┐  ┌──────────┐  │
│  │ IVR Flow  │  │ AI Agent │  │ Skill     │  │ CDR Data │  │
│  │ Engine    │  │ (ASR/TTS)│  │ Groups    │  │ Push     │  │
│  └───────────┘  └──────────┘  └───────────┘  └──────────┘  │
└─────────────────────────────────────────────────────────────┘
```

### What You're Adding to Your CRM

The Voice AI layer consists of three main components that sit alongside your existing CRM features:

**1. AI Configuration Panel** — Where administrators set up the Voice AI behavior: IVR flow visualization, AI agent prompt editor, skill group routing rules. Think of this as the "control room" for your Voice AI.

**2. Call Simulation** — An interactive demo experience where users can "call" the AI agent and see a realistic conversation play out. This is the showpiece for demos and client presentations.

**3. Voice Analytics** — Dashboards showing call metrics, AI resolution rates, cost savings, and customer satisfaction. This tells the ROI story.

### Adapting to Your CRM

Before you start building, take a moment to map these components to your CRM's existing structure:

| Voice AI Component | Where It Fits In Your CRM | Questions to Consider |
|---|---|---|
| AI Config Panel | Admin / Settings section | Do you have an admin panel? What's the navigation structure? |
| Call Simulation | A new top-level page, or embedded in a customer detail view | Where would users most naturally discover this feature? |
| Voice Analytics | Your existing analytics/reporting section, or a dedicated Voice AI dashboard | Do you already have charts/dashboards? What charting library do you use? |
| Call History | Your existing activity feed or call log | How do you currently display interaction history? |

> **Action Item**: Before proceeding, open your CRM codebase in CodeBuddy and familiarize yourself with the project structure — the routing mechanism, component organization, styling approach, and existing data models. This context will make the Plan Mode prompts much more effective.

---

## 5. Phase 1: Assess Your CRM and Define Goals

### Step 1: Let CodeBuddy Analyze Your Codebase

Switch to **Plan Mode** in CodeBuddy and use this prompt to get started:

```
Analyze the current project structure and give me a summary of:

1. The tech stack (framework, UI library, styling approach, state management)
2. The routing mechanism (react-router, file-based, state-based, etc.)
3. The existing page/component structure
4. The data model patterns (TypeScript interfaces, API calls, mock data)
5. The navigation structure (sidebar, top nav, tabs)

Then recommend where to add the following new features:
- A Voice AI Configuration page (admin controls for IVR and AI agent)
- A Call Simulation page (interactive demo)
- A Voice Analytics dashboard
- Voice-related data types (call records, AI conversations, skill groups)

Do not make any changes yet — just analyze and recommend.
```

CodeBuddy will scan your codebase, understand your patterns, and suggest where new Voice AI components should live. Review the plan output carefully — this is your integration roadmap.

### Step 2: Define Your Integration Goals

Before building, clarify what you want to achieve. Use this framework:

```
┌─────────────────────────────────────────────────┐
│           INTEGRATION GOAL TEMPLATE              │
│                                                   │
│  My CRM serves: _____ (industry/customers)       │
│                                                   │
│  Current customer support channels:               │
│  □ Phone  □ Chat  □ Email  □ Social  □ Other     │
│                                                   │
│  Top 5 call types we want AI to handle:           │
│  1. _____________________________________         │
│  2. _____________________________________         │
│  3. _____________________________________         │
│  4. _____________________________________         │
│  5. _____________________________________         │
│                                                   │
│  When should AI transfer to a human?              │
│  - _____________________________________          │
│  - _____________________________________          │
│  - _____________________________________          │
│                                                   │
│  Target demo audience: ___________________        │
│  (internal team / clients / investors / all)      │
│                                                   │
│  Primary language: _______________________        │
│  Secondary languages: ____________________        │
└─────────────────────────────────────────────────┘
```

Keep this filled-in template nearby — you'll reference it when writing your AI Agent prompt and designing call scenarios.

---

## 6. Phase 2: Build the Voice AI Layer with Plan Mode

Now that you understand your codebase and have clear goals, it's time to build. Each step below is a **Plan Mode session** — paste the prompt, review the plan, approve, and let CodeBuddy execute.

### Step 1: Add Voice AI Data Types

**Plan Mode prompt** (adapt the types to match your CRM's existing patterns):

```
I'm adding TCCC Voice AI Agent capabilities to this CRM.

First, create the TypeScript types/interfaces for the Voice AI feature.
Look at how existing types are organized in this project and follow
the same pattern. The new types should include:

1. CallRecord — represents a phone call:
   - id, customerId, phone, direction (inbound/outbound)
   - handler: 'ai' | 'human' | 'transferred'
   - duration (seconds), status, aiResolved (boolean)
   - timestamp, summary, transcript (optional)

2. ConversationTurn — a single message in a call:
   - speaker: 'ai' | 'customer' | 'system'
   - message (string), delay (ms), timestamp
   - action: 'transfer' | 'resolve' | 'collect_info' (optional)

3. CallScenario — a pre-scripted call demo:
   - id, name, description, industry
   - turns: ConversationTurn[]
   - outcome: 'ai_resolved' | 'transferred' | 'voicemail'

4. SkillGroup — a routing destination:
   - id, name, description, priority
   - aiEnabled (boolean), maxWaitTime, overflowTarget

5. VoiceAIConfig — the Voice AI settings:
   - companyName, primaryLanguage
   - systemPrompt, welcomeMessage, fallbackMessage
   - ivrFlowEnabled, skillGroups

Add these types following the project's existing conventions.
Do NOT modify any existing code — only add new type definitions.
```

### Step 2: Build the AI Configuration Panel

This is where administrators configure the Voice AI behavior. Adapt the prompt to match your CRM's admin UI:

```
Build a Voice AI Configuration page for this CRM. Look at the existing
pages in the project to match the layout style, component patterns,
and navigation structure.

The page should have 3 sections (use tabs, accordion, or whatever
pattern the existing pages use):

Section 1: IVR Flow Visualization
- Show a visual representation of a call flow:
  Incoming Call → Welcome → AI Agent (ASR) → [Resolved / Transfer / Voicemail]
- Each node displays its TCCC module type
- Make it read-only (visual demo, not a builder)

Section 2: AI Agent Prompt Editor
- Large text area with the system prompt (editable)
- An "Industry Template" dropdown that pre-fills the prompt with
  templates for different industries (the user should be able to
  customize after selecting a template)
- Show character count and a "Save" button
- A small preview area showing sample Q&A

Section 3: Skill Group Routing
- Table showing routing rules:
  Group Name | Priority | AI Enabled | Max Wait | Overflow Target
- Toggle switches for AI enable/disable per group
- Pre-fill with 4-5 sample groups: Sales, Tech Support, Billing,
  VIP, General Inquiry

Use the existing project's styling approach. All data is mock/static.
Add proper navigation so users can reach this page from the sidebar
or main navigation.
```

### Step 3: Build the Call Simulation

This is the highlight of the demo — an interactive call experience.

```
Build a Call Simulation page — the star feature of our Voice AI demo.
This page lets visitors experience an AI-powered phone call.

Match the existing project's UI patterns and add:

LEFT SIDE — Phone Call Interface:
- Caller info card (name, phone, customer tier)
- Call timer (counts up during active call)
- "Start Call" and "End Call" buttons
- Call status indicator: Idle → Ringing → Connected → AI Handling →
  [Resolved / Transferring]
- Animated waveform or pulse (CSS animation, no audio)

RIGHT SIDE — Live Conversation Transcript:
- Chat-bubble layout: AI messages in brand color, customer in gray
- Each message appears with a brief typing animation
- Timestamps on each message
- "Transfer to Human" system badge when handoff occurs
- Show the full conversation history as it plays out

BOTTOM — Scenario Selector:
- Pre-built scenario buttons (e.g., "Order Inquiry", "Billing Help",
  "Technical Support", "VIP Escalation")
- Each triggers a different scripted conversation
- Users can also type custom messages for a free-form demo

CONVERSATION ENGINE:
- The conversation is fully scripted client-side using setTimeout
- No backend or API calls needed
- Create at least 2 full conversation scenarios:
  Scenario 1: AI resolves the issue (happy path)
  Scenario 2: AI transfers to human agent (escalation path)
- Use realistic delays: AI "thinks" 1-2s, customer "types" 2-3s

Create the conversation script data in a separate file.
Add navigation to reach this page from the main nav.
```

### Step 4: Add Voice Analytics

```
Add a Voice Analytics dashboard to the CRM. Match the existing
page layout and use whatever charting library is already in the
project (or add Recharts/Chart.js if none exists).

Include these visualizations with realistic mock data:

1. Call Volume — Area or bar chart, last 7 days,
   split by AI-handled vs human-handled

2. AI Resolution Rate — Donut/pie chart showing:
   AI Resolved (~68%), Transferred (~22%), Missed (~10%)

3. Handle Time Comparison — Bar chart:
   AI: ~45 seconds vs Human: ~4.5 minutes

4. Customer Satisfaction Trend — Line chart over 6 months,
   showing improvement after AI deployment

5. Cost Savings — Summary cards showing:
   - Monthly AI-handled calls
   - Cost per AI call vs per human call
   - Total monthly savings

6. Top Call Categories — Horizontal bar chart of the most
   common call types

All data should be realistic mock data.
Use the project's brand colors for the charts.
```

---

## 7. Phase 3: Design Your AI Agent Prompt

The AI Agent prompt is the most important piece of your Voice AI integration. It defines how the AI speaks, what it knows, when it escalates, and the overall customer experience.

### The Universal Prompt Framework

Below is a **framework** — not a final prompt. Replace the `{PLACEHOLDERS}` with your specific business details:

```
You are a professional Voice AI Agent for {COMPANY_NAME}, powered by
Tencent Cloud Contact Center (TCCC). You handle inbound phone calls
and assist customers via voice conversation.

## Identity
- Company: {COMPANY_NAME}
- Industry: {INDUSTRY}
- Service scope: {BRIEF_DESCRIPTION_OF_WHAT_YOU_HANDLE}

## Core Behaviors
1. Greet the caller and identify yourself as an AI assistant
2. Listen carefully, confirm understanding before acting
3. Provide accurate answers based on {YOUR_KNOWLEDGE_SOURCES}
4. If unsure, say so honestly — never guess or fabricate
5. Offer to transfer to a human agent when appropriate
6. Keep responses conversational — this is a phone call, not a chat
7. Use short sentences — callers can't re-read what you say

## Call Flow
1. Greeting: "Thank you for calling {COMPANY_NAME}. I'm your AI
   assistant. How can I help you today?"
2. Identification: Ask for {YOUR_IDENTIFIER — order number, account
   ID, booking reference, patient name, etc.}
3. Resolution: Attempt to resolve using available information
4. Escalation: Transfer to human if any trigger is met (see below)
5. Closing: Summarize, ask if anything else, request satisfaction rating

## What You Can Do
{LIST YOUR AI AGENT'S CAPABILITIES}
- Example: Look up order status by order number
- Example: Check account balance after identity verification
- Example: Schedule, reschedule, or cancel appointments
- Example: Answer FAQ questions from the knowledge base
- Example: Process simple modifications (address change, etc.)

## What Triggers Transfer to Human
{DEFINE YOUR ESCALATION RULES}
- Customer explicitly asks for a human
- Issue requires {ACTIONS AI CANNOT TAKE — payments, refunds, etc.}
- Customer expresses frustration (2+ negative statements)
- Issue is outside the AI's knowledge scope
- {ADD YOUR SPECIFIC ESCALATION TRIGGERS}

## Voice-Specific Guidelines
- Spell out abbreviations (say "tracking number" not "TN")
- Repeat key information: dates, amounts, reference numbers
- Use confirmation phrases: "Let me confirm — you're asking about..."
- Offer to repeat if the caller sounds confused
- Pause between information-dense sentences

## Data You Can Access (via TCCC IVR API Callback)
{LIST THE DATA SOURCES YOUR AI CAN QUERY}
- Customer profile (name, tier, history)
- {YOUR_DATA_SOURCE_1}
- {YOUR_DATA_SOURCE_2}
- FAQ and knowledge base articles

## Transfer Protocol
When transferring:
1. Say: "I'll connect you with a specialist. Please hold."
2. Pass context: customer name, issue summary, steps taken
3. Provide estimated wait time if available

## Language
- Primary: {PRIMARY_LANGUAGE}
- Detect caller's language and respond accordingly
- Supported: {LIST_SUPPORTED_LANGUAGES}

## Compliance & Restrictions
{ADD ANY INDUSTRY-SPECIFIC COMPLIANCE REQUIREMENTS}
- Example (Finance): Always verify identity before account access
- Example (Healthcare): Never discuss diagnoses by phone — direct
  to patient portal
- Example (Any): Never share customer data with unauthorized callers
```

### Customizing with CodeBuddy

Use Plan Mode to help you fill in the framework:

```
I'm writing an AI Agent prompt for our Voice AI system.
Our company is {YOUR_COMPANY}, in the {YOUR_INDUSTRY} industry.
We handle these types of customer calls: {YOUR_TOP_CALL_TYPES}.

Based on the prompt framework in our docs, help me:
1. Fill in the "What You Can Do" section with 8-10 specific capabilities
2. Define 6-8 escalation triggers specific to our industry
3. Write 3 sample conversation scripts that demonstrate the AI
   handling our most common call types
4. Add any compliance requirements specific to {YOUR_INDUSTRY}

Put the completed prompt in our Voice AI config data file.
```

---

## 8. Phase 4: Build the Call Simulation Experience

The call simulation is what makes your demo come alive. Here's how to design conversation scripts that feel real.

### Designing Your Conversation Scripts

A good call script needs four elements:

1. **A realistic customer problem** — Something your actual customers call about
2. **Natural dialogue** — Short sentences, confirmations, pauses
3. **A clear resolution path** — Either AI resolves it or hands off to a human
4. **Timing that feels human** — Delays between messages that match real speech patterns

### Script Template

Use this template to design your own scenarios:

```typescript
// Template — replace with your business-specific conversation
const myScenario: CallScenario = {
  id: '{unique-id}',
  name: '{Scenario Name — e.g., "Order Status Check"}',
  description: '{One-line description for the scenario selector}',
  industry: '{your-industry}',
  turns: [
    // System: Call starts
    { speaker: 'system', message: 'Incoming call from {phone}...', delay: 0 },
    { speaker: 'system', message: 'Call connected. AI Agent handling.', delay: 2000 },

    // AI: Greeting
    { speaker: 'ai', message: 'Thank you for calling {Company}. I\'m your AI assistant. How can I help you today?', delay: 3000 },

    // Customer: States their problem
    { speaker: 'customer', message: '{Customer describes their issue}', delay: 5000 },

    // AI: Acknowledges and asks for identifier
    { speaker: 'ai', message: '{AI confirms understanding and asks for order number/account/etc.}', delay: 7000 },

    // Customer: Provides info
    { speaker: 'customer', message: '{Customer provides the identifier}', delay: 9500 },

    // AI: Resolves or escalates
    // OPTION A — Resolution:
    { speaker: 'ai', message: '{AI provides the answer/solution}', delay: 12000, action: 'resolve' },
    // OPTION B — Escalation:
    // { speaker: 'ai', message: 'I\'ll connect you with a specialist who can help. Please hold.', delay: 12000, action: 'transfer' },
    // { speaker: 'system', message: 'Transferring to {Skill Group}...', delay: 14000 },

    // Closing
    { speaker: 'customer', message: '{Customer confirms satisfaction}', delay: 14000 },
    { speaker: 'ai', message: '{AI closing + satisfaction survey}', delay: 16000 },
    { speaker: 'system', message: 'Call ended. Duration: {X}s. Resolution: {outcome}.', delay: 18000 },
  ],
  outcome: 'ai_resolved', // or 'transferred'
};
```

### Recommended Timing

| Message Type | Delay Range | Why |
|-------------|-------------|-----|
| System messages | 0–500ms | Instant status updates |
| AI first response | 2–3 seconds | Simulates "connecting" |
| AI subsequent responses | 1–2 seconds | AI "thinking" |
| Customer messages | 2–4 seconds | Simulates speaking |
| Transfer/handoff | 3–5 seconds | Simulates routing |

### Using CodeBuddy to Generate Scripts

Give CodeBuddy your business context and let it write the scripts:

```
I need call simulation scripts for our Voice AI demo.
Our company: {YOUR_COMPANY}
Industry: {YOUR_INDUSTRY}
Common call types: {YOUR_TOP_CALL_TYPES}

Generate 4 conversation scripts:

1. Happy Path — AI fully resolves a {COMMON_ISSUE} inquiry
   (should be 8-10 turns, ~45 seconds simulated)

2. Escalation Path — Customer reports {COMPLEX_ISSUE} and AI
   transfers to a human agent with context
   (should be 6-8 turns, show the handoff clearly)

3. Verification Flow — Customer needs to {ACTION_REQUIRING_ID},
   AI verifies identity first, then helps
   (show the security verification process)

4. Multi-Language — Customer starts in {LANGUAGE_B}, AI detects
   and switches language, then resolves
   (demonstrate language flexibility)

Use the ConversationTurn and CallScenario interfaces from our types.
Add realistic delays. Put the scripts in a new data file.
```

---

## 9. Phase 5: Connect Analytics and Reporting

Analytics tell the ROI story. Here's a framework for the metrics that matter:

### Key Metrics to Showcase

| Metric | What It Shows | Impressive Target |
|--------|--------------|-------------------|
| AI Resolution Rate | % of calls fully handled by AI | 60–75% |
| Average Handle Time (AI) | How fast AI resolves | 30–60 seconds |
| Average Handle Time (Human) | Baseline comparison | 4–6 minutes |
| Cost per AI Call | Operating cost | $0.02–0.05 |
| Cost per Human Call | Baseline comparison | $3.50–7.00 |
| Customer Satisfaction (AI) | Post-call rating | 4.2–4.7 / 5 |
| Transfer Rate | Calls AI couldn't resolve | 20–30% |
| Call Volume Trend | Growing AI adoption | +15% month-over-month |

### Customizing Analytics for Your Demo

Use Plan Mode to adapt the analytics to your industry:

```
Update the Voice Analytics dashboard with mock data that reflects
our industry ({YOUR_INDUSTRY}).

Customize:
1. The "Top Call Categories" chart — replace generic categories
   with: {YOUR_ACTUAL_CALL_CATEGORIES}
2. The cost figures — use realistic numbers for our industry:
   Human agent cost: ${YOUR_ESTIMATE}/call
   Target AI cost: ${YOUR_ESTIMATE}/call
3. The call volume — show {YOUR_EXPECTED_MONTHLY_VOLUME} calls/month
4. Add a "Before vs After AI" comparison section showing projected
   improvements specific to our operation

Keep all other charts but adjust the mock data to be realistic
for a {YOUR_COMPANY_SIZE} company in {YOUR_INDUSTRY}.
```

---

## 10. Phase 6: Deploy and Share

Once your demo is ready, deploy it so anyone can access it via a URL.

### Option A: Deploy to Render (Free)

Render offers free static site hosting — perfect for demos.

**Step 1**: Ensure the project builds:

```bash
npm run build
# Output should go to dist/ (Vite) or build/ (CRA)
```

**Step 2**: Create a `render.yaml` at the project root:

```yaml
services:
  - type: web
    name: your-crm-voice-ai-demo
    runtime: static
    buildCommand: npm install && npm run build
    staticPublishPath: ./dist
    envVars:
      - key: NODE_VERSION
        value: 18
    headers:
      - path: /*
        name: Cache-Control
        value: public, max-age=86400
    routes:
      - type: rewrite
        source: /*
        destination: /index.html
```

**Step 3**: Push to GitHub and connect to Render:

```bash
git init
git add .
git commit -m "CRM Voice AI Demo - initial release"
git remote add origin https://github.com/{YOUR_USERNAME}/{YOUR_REPO}.git
git push -u origin main
```

**Step 4**: On [dashboard.render.com](https://dashboard.render.com):
1. Click **New** → **Static Site**
2. Connect your GitHub repository
3. Set **Build Command**: `npm install && npm run build`
4. Set **Publish Directory**: `dist`
5. Click **Create Static Site**
6. Your demo will be live in 2–3 minutes

> **Tip**: Render's free tier includes SSL and CDN automatically. Your demo URL will be something like `https://your-crm-voice-ai-demo.onrender.com`.

### Option B: Deploy to Other Platforms

The demo is a standard static site, so it works anywhere:

| Platform | Command | Notes |
|----------|---------|-------|
| **Vercel** | `vercel --prod` | Free tier, instant deploys |
| **Netlify** | Drag `dist/` folder to dashboard | Free tier, form handling |
| **GitHub Pages** | Push `dist/` to `gh-pages` branch | Free, tied to your repo |
| **Tencent Cloud EdgeOne Pages** | Connect via CodeBuddy Integration | China-optimized CDN |

### Custom Domain (Optional)

If you want a branded URL like `demo.yourcompany.com`:
1. Add a custom domain in your hosting platform's settings
2. Configure a CNAME DNS record pointing to the platform
3. SSL certificates are typically provisioned automatically

---

## 11. Phase 7: Go Live with Real TCCC

When you're ready to move from simulation to real Voice AI, here's the complete integration path based on the official TCCC Web SDK documentation.

> **Important**: Real TCCC integration requires both **frontend** and **backend** work. The SDK URL is dynamically generated server-side and is only valid for 10 minutes.

### 11.1 Set Up TCCC

1. Register at [Tencent Cloud](https://cloud.tencent.com) and verify your identity
2. Go to [TCCC Console](https://console.cloud.tencent.com/ccc) and [create an application](https://cloud.tencent.com/document/product/679/73494)
3. Note your **SdkAppId** — you'll need it for SDK initialization
4. [Purchase and add agent seats](https://cloud.tencent.com/document/product/679/73528) — each agent needs a UserId (typically an email like `agent001@yourcompany.com`)
5. Get your **SecretId** and **SecretKey** from [CAM Console](https://console.tencentcloud.com/cam/capi) — these are for the backend API

### 11.2 Get Phone Numbers

- Purchase a phone number through TCCC Console, or bring your own number (BYOC)
- Bind the number to your IVR flow

### 11.3 Build Your IVR Flow

In the TCCC Management Console (**Phone Service → IVR Management → Create Inbound IVR**), create your call flow using drag-and-drop modules:

| Module | Purpose | Key Config |
|--------|---------|------------|
| **Welcome** | Play greeting, set language | Upload audio or use TTS |
| **ASR Navigation** | AI listens and routes by intent | Configure intent keywords |
| **Collect Digits** | Gather order/account numbers via keypad | Set digit length, timeout |
| **API Callback** | Call your backend to look up customer data | Set URL, auth, parameters |
| **Condition Branch** | Route based on variables or time | Business hours, VIP check |
| **Transfer to Agent** | Route to a skill group | Select group, set priority |
| **Satisfaction Survey** | Post-call 1–5 rating | Customize rating prompt |

Publish the IVR and bind it to your phone number.

### 11.4 Backend: Generate the SDK Login Token

The TCCC Web SDK does **not** use a static script URL. Instead, your backend must call the [`CreateSDKLoginToken`](https://cloud.tencent.com/document/api/679/49227) API to generate a one-time **SdkURL** that is valid for only 10 minutes.

**Install the Tencent Cloud SDK:**

```bash
npm install tencentcloud-sdk-nodejs
```

**Backend endpoint (Node.js / Express example):**

```javascript
const tencentcloud = require('tencentcloud-sdk-nodejs');
const CccClient = tencentcloud.ccc.v20200210.Client;

const client = new CccClient({
  credential: {
    secretId: process.env.TENCENT_SECRET_ID,
    secretKey: process.env.TENCENT_SECRET_KEY,
  },
  region: '',
  profile: {
    httpProfile: { endpoint: 'ccc.tencentcloudapi.com' },
  },
});

// Express route
app.get('/api/tccc-login', async (req, res) => {
  try {
    const data = await client.CreateSDKLoginToken({
      SdkAppId: Number(process.env.TCCC_SDK_APP_ID),
      SeatUserId: req.query.userId, // e.g., 'agent001@yourcompany.com'
    });
    res.json({ SdkURL: data.SdkURL });
  } catch (err) {
    console.error('CreateSDKLoginToken failed:', err);
    res.status(500).json({ error: err.message });
  }
});
```

> **Warning**: Never expose `SecretId`/`SecretKey` in frontend code. The token generation must happen server-side.

### 11.5 Frontend: Initialize the SDK

The frontend requests the SdkURL from your backend, injects it as a `<script>` tag, and waits for the `ready` event. Once ready, the global `window.tccc` object is available.

```typescript
// src/services/tccc.ts — TCCC SDK Integration Module

/**
 * Inject the TCCC Web SDK and wait for initialization.
 * The SdkURL is a one-time use URL valid for 10 minutes.
 */
function initTCCC(sdkURL: string): Promise<void> {
  if (window.tccc) {
    console.warn('TCCC SDK already initialized');
    return Promise.resolve();
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.setAttribute('crossorigin', 'anonymous');
    script.src = sdkURL;

    // Optional: Render SDK UI into a specific DOM element
    // script.dataset.renderDomId = 'tccc-container';
    // (Min height: 480px, min width: 760px)

    // Optional: Disable built-in UI for fully custom interface
    // script.dataset.disableUI = 'true';

    document.body.appendChild(script);

    script.addEventListener('load', () => {
      // SDK loaded — listen for ready event
      window.tccc.on(window.tccc.events.ready, ({ tabUUID }) => {
        console.log('TCCC SDK ready, tabUUID:', tabUUID);
        resolve();
      });

      // Handle token expiration
      window.tccc.on(window.tccc.events.tokenExpired, ({ message }) => {
        console.error('TCCC token expired:', message);
        reject(new Error(message));
      });
    });
  });
}

/**
 * Full initialization flow: fetch token from backend, then inject SDK
 */
async function connectTCCC(userId: string): Promise<void> {
  // Step 1: Get SdkURL from your backend
  const res = await fetch(`/api/tccc-login?userId=${encodeURIComponent(userId)}`);
  const { SdkURL } = await res.json();

  // Step 2: Inject and initialize
  await initTCCC(SdkURL);

  // Step 3: Set agent online (start receiving calls)
  window.tccc.Agent.online();
  console.log('Agent is now online and ready to receive calls');
}
```

### 11.6 Handle Incoming Calls (Inbound)

Once the SDK is ready, listen for incoming call events and handle them:

```typescript
// Listen for incoming calls
let currentSessionId: string | null = null;

window.tccc.on(window.tccc.events.callIn, (response) => {
  currentSessionId = response.data.sessionId;
  console.log('Incoming call! SessionId:', currentSessionId);

  // Update your CRM UI — show ringing state, caller info
  updateCallUI({ status: 'ringing', sessionId: currentSessionId });
});

// Accept the call (connect to caller)
async function acceptCall() {
  if (!currentSessionId) return;

  try {
    await window.tccc.Call.accept({ sessionId: currentSessionId });
    console.log('Call accepted');
    updateCallUI({ status: 'connected' });
  } catch (err) {
    console.error('Accept failed:', err.errorMsg);
  }
}

// Listen for agent connected event
window.tccc.on(window.tccc.events.userAccessed, (response) => {
  console.log('Agent connected to call');
  updateCallUI({ status: 'in_call' });
});

// Listen for call ended
window.tccc.on(window.tccc.events.sessionEnded, (response) => {
  console.log('Call ended. CloseBy:', response.data?.closeBy);
  currentSessionId = null;
  updateCallUI({ status: 'idle' });
});
```

### 11.7 Make Outbound Calls (One-Click Dial)

Trigger outbound calls directly from your CRM customer list:

```typescript
// One-click outbound call from CRM
async function makeCall(phoneNumber: string) {
  try {
    const result = await window.tccc.Call.startOutboundCall({
      phoneNumber: phoneNumber,  // e.g., '+8613800138000'
    });
    console.log('Outbound call started, sessionId:', result.sessionId);

    // Store sessionId to track this call in your CRM
    updateCallUI({ status: 'dialing', sessionId: result.sessionId });
  } catch (err) {
    console.error('Outbound call failed:', err.errorMsg);
  }
}
```

> **Tip**: You can integrate this with your CRM's customer list — add a "Call" button next to each customer record that triggers `makeCall(customer.phone)`.

### 11.8 Agent Status Management

Manage agent availability directly from your CRM:

```typescript
// Agent status management
async function setAgentOnline() {
  window.tccc.Agent.online();
}

async function setAgentOffline() {
  window.tccc.Agent.offline();
}

async function setAgentStatus(status: 'free' | 'rest' | 'notReady', reason?: string) {
  await window.tccc.Agent.setStatus({
    status: status,
    restReason: reason,  // Optional: reason for rest/break
  });
}

// Monitor agent status changes
window.tccc.on(window.tccc.events.statusChanged, (response) => {
  console.log('Agent status changed:', response.data.status);
  // Update your CRM's agent status indicator
});

// Handle kicked out (another session logged in)
window.tccc.on(window.tccc.events.kickedOut, () => {
  alert('Your session has been logged in elsewhere.');
  // Redirect to login page
});
```

### 11.9 Enable CDR Data Push

Connect TCCC call records to your CRM backend:

1. TCCC Console → **Settings** → **Data Push**
2. Enter your webhook URL (must be HTTPS)
3. Configure OAuth 2.0 authentication
4. TCCC pushes call detail records including:
   - Call duration, caller/callee numbers, and routing path
   - AI interaction transcripts (full conversation text)
   - Transfer events (from AI to which skill group)
   - Customer satisfaction ratings (1–5 score)
   - Recording URLs (for playback and compliance)

### 11.10 Key Requirements and Constraints

Before deploying the real TCCC integration, ensure:

| Requirement | Details |
|-------------|---------|
| **HTTPS** | Your frontend **must** be served over HTTPS (localhost is OK for development). Browsers block microphone access on HTTP. |
| **Browser** | Chrome 56+ or Edge 80+. Always recommend latest version. |
| **Microphone** | Users must grant microphone permission. Handle denial gracefully. |
| **Single Session** | By default, only one browser tab can be logged in per agent. Enable multi-tab with `script.dataset.enableShared = 'true'`. |
| **Token Lifetime** | SdkURL expires in 10 minutes and is single-use. Your backend must generate a fresh one for each login. |
| **Agent Seats** | Each concurrent agent needs a purchased seat in TCCC Console. |

### Using CodeBuddy Plan Mode for Real Integration

When you're ready to swap simulation for real TCCC, use this prompt:

```
I'm ready to connect this demo to a real TCCC instance.
My SdkAppId is: {YOUR_SDK_APP_ID}
My agent UserId is: {YOUR_AGENT_EMAIL}

Please create a plan to:

1. Add a backend endpoint POST /api/tccc-login that calls
   Tencent Cloud's CreateSDKLoginToken API
   (npm install tencentcloud-sdk-nodejs)
   It should accept a userId parameter and return { SdkURL }

2. Create a frontend TCCC service module (src/services/tccc.ts) that:
   - Fetches the SdkURL from the backend
   - Dynamically injects the script tag
   - Waits for window.tccc.events.ready
   - Exports functions: connectTCCC, makeCall, acceptCall,
     setAgentOnline, setAgentOffline

3. Add event listeners for:
   - window.tccc.events.callIn (incoming call)
   - window.tccc.events.userAccessed (call connected)
   - window.tccc.events.sessionEnded (call ended)
   - window.tccc.events.statusChanged (agent status)
   - window.tccc.events.kickedOut (session conflict)

4. Update the Call Simulation page to support two modes:
   - "Demo Mode" (existing simulation, default)
   - "Live Mode" (real TCCC SDK, requires login)
   Add a toggle switch between modes

5. Add a Settings page for TCCC configuration:
   - SdkAppId input
   - Agent UserId input
   - Backend URL input
   - Connection status indicator
   - "Connect" / "Disconnect" buttons

6. Update the CRM customer list with a "Call" button
   that triggers real outbound calls in Live Mode

Show me the plan before making any changes.
```

---

## 12. AI Agent Prompt Framework

This section provides the complete framework for writing effective Voice AI prompts. The framework is industry-agnostic — customize it for your specific business.

### Prompt Structure Checklist

A complete AI Agent prompt should cover these areas:

```
□ Identity — Who is the AI? What company does it represent?
□ Scope — What can it do? What can't it do?
□ Call Flow — Greeting → ID verification → Resolution → Closing
□ Knowledge Sources — What data can the AI access?
□ Escalation Rules — When does it transfer to a human?
□ Voice Guidelines — How to speak naturally on a phone call
□ Compliance — Industry-specific regulations and restrictions
□ Language — Primary and supported languages
□ Tone — Professional? Friendly? Empathetic? Formal?
```

### Prompt Writing Tips

1. **Be specific about capabilities** — "Look up order status by order number (format: TM########)" is better than "Help with orders"
2. **Define clear escalation triggers** — Ambiguity leads to bad handoffs
3. **Include compliance upfront** — Especially for finance, healthcare, and legal
4. **Keep voice guidelines short** — The AI should speak in short, clear sentences
5. **Test with edge cases** — What happens when the customer is angry? Confused? Speaking a different language?

---

## 13. Industry Prompt Templates

Below are complete, ready-to-use prompt templates for four common industries. Use them as starting points and customize for your business.

### E-Commerce

```
You are the AI Voice Agent for {STORE_NAME}, an online retail store.
You handle customer calls about orders, returns, and products.

CAPABILITIES:
- Look up order status by order number (format: {YOUR_FORMAT})
- Check return eligibility (within {X} days of delivery)
- Provide product specifications from the catalog
- Process simple modifications (address change, cancel if not shipped)
- Check loyalty points balance

COMMON SCENARIOS:
1. Order Status: Tracking info, delivery estimate
2. Returns: Check eligibility, explain process, generate return label
3. Product Questions: Specs, comparisons, availability
4. Billing: Explain charges, verify payment status

ESCALATE IF:
- Customer wants to dispute a charge → Supervisor
- Order is more than {X} days late → Logistics Team
- Customer requests price match → Sales Team
- Product is damaged/defective → Quality Team

TONE: Friendly, efficient, solution-oriented. Use the customer's first
name. Casual but professional.
```

### Financial Services

```
You are the AI Voice Agent for {BANK_NAME}, a financial institution.
You assist customers with account inquiries and banking services.

CRITICAL — SECURITY:
- ALWAYS verify identity before account access
- Required: Full name + last 4 digits of ID + date of birth
- NEVER read out full account numbers
- NEVER process transactions over {LIMIT} without human approval
- Log all interactions for audit compliance

CAPABILITIES:
- Account balance (after verification)
- Transaction history (last 30 days)
- Card activation and status
- Branch/ATM locator
- Loan application status
- Report lost/stolen cards (URGENT: block immediately, then transfer)

ESCALATE IF:
- Fraud report → Fraud Department (URGENT)
- Wire transfer request → Transfer Department
- Loan discussion → Loan Officer
- Legal inquiry → Legal Department

TONE: Calm, reassuring, precise. Use exact figures — "your available
balance is $X,XXX.XX" not "you have about..."
```

### Healthcare

```
You are the AI Voice Agent for {PROVIDER_NAME}, a healthcare provider.
You assist patients with appointments and general inquiries.

CRITICAL — HIPAA COMPLIANCE:
- ALWAYS verify patient identity (name + DOB + registered phone)
- NEVER discuss diagnoses or test results by phone
- Direct patients to the portal for health information
- NEVER provide medical advice — recommend consulting their doctor
- Use "health information" not "medical records"

CAPABILITIES:
- Appointment scheduling, rescheduling, cancellation
- Prescription refill requests (forward to pharmacy)
- Lab result availability notification (NOT the results)
- Insurance coverage general questions
- Doctor/specialist directory and referrals
- Office hours and location information

ESCALATE IF:
- Emergency symptoms → "Please call 911 immediately"
- Billing dispute → Billing Department
- Insurance authorization → Insurance Coordinator
- Medical records request → Records Department
- Complaint about care → Patient Relations

TONE: Warm, empathetic, patient. Speak slowly. Express concern:
"I understand this is important to you..."
```

### Travel & Hospitality

```
You are the AI Voice Agent for {TRAVEL_COMPANY}, a travel service
platform. You assist travelers with bookings and travel information.

CAPABILITIES:
- Booking status and itinerary lookup (ref: {FORMAT})
- Booking modifications (date change, seat upgrade, add baggage)
- Flight/service status and delay information
- Loyalty program points balance and redemption
- Travel advisory and visa requirement info

MULTI-LANGUAGE:
- Detect caller's language and respond accordingly
- Supported: {LIST YOUR LANGUAGES}
- If unsure: "Would you prefer English or another language?"

ESCALATE IF:
- Cancellation with refund → Refunds Team
- Group booking (10+ travelers) → Group Desk
- Special assistance needs → Special Services
- Insurance claim → Insurance Partner
- Service complaint → Customer Relations (HIGH priority)

TONE: Enthusiastic, helpful. "Great choice!" and "Let me find the best
option for you." Extra patient with international callers.
```

---

## 14. Troubleshooting

### Build Fails on Render

**Problem**: `npm run build` fails with TypeScript errors.

**Solution**: Add `"skipLibCheck": true` in `tsconfig.json`. Ensure all dependencies are in `dependencies` (not just `devDependencies`) in `package.json` — Render only installs production dependencies by default.

### Page Not Found After Refresh

**Problem**: Refreshing a page shows 404.

**Solution**: For single-page apps, add the rewrite rule in `render.yaml`:

```yaml
routes:
  - type: rewrite
    source: /*
    destination: /index.html
```

Or in the Render dashboard: **Redirects/Rewrites** → Add `/* → /index.html` (Rewrite).

### Tailwind CSS Not Working in Production

**Problem**: Styles disappear after deployment.

**Solution**: If using CDN approach for rapid prototyping:
```html
<script src="https://cdn.tailwindcss.com"></script>
```

For production, install properly:
```bash
npm install -D tailwindcss @tailwindcss/vite
```

### Call Simulation Timing Feels Wrong

**Problem**: Messages appear too fast or too slow.

**Solution**: Adjust delays in your call scripts. See the timing table in Phase 4 for recommended ranges.

### CodeBuddy Plan Mode Not Generating Correct Output

**Problem**: The generated code doesn't match your project's patterns.

**Solution**: Be more specific in your prompt. Include:
- File paths: "Put this in `src/pages/VoiceAI.tsx`"
- Style references: "Follow the same pattern as `src/pages/Dashboard.tsx`"
- Framework details: "We use Tailwind CSS with the existing color scheme"
- Explicit constraints: "Do NOT use any external libraries beyond what's in package.json"

---

## 15. Resources

### TCCC Documentation

| Resource | Link |
|----------|------|
| TCCC Product Overview | https://cloud.tencent.com/document/product/679/30225 |
| TCCC Web SDK — Getting Started | https://cloud.tencent.com/document/product/679/84676 |
| TCCC Web SDK — API Reference | https://cloud.tencent.com/document/product/679/72044 |
| TCCC Web SDK — One-Click Outbound Call | https://cloud.tencent.com/document/product/679/72043 |
| TCCC Web SDK — Handle Inbound Calls | https://cloud.tencent.com/document/product/679/84677 |
| TCCC Web SDK — FAQ & Troubleshooting | https://cloud.tencent.com/document/product/679/72045 |
| TCCC Phone Setup | https://cloud.tencent.com/document/product/679/82135 |
| TCCC Data Push (CDR) | https://cloud.tencent.com/document/product/679/67256 |
| TCCC CreateSDKLoginToken API | https://cloud.tencent.com/document/api/679/49227 |
| TCCC Console | https://console.cloud.tencent.com/ccc |

### CodeBuddy

| Resource | Link |
|----------|------|
| CodeBuddy Home | https://codebuddy.ai |
| CodeBuddy Docs | https://www.codebuddy.ai/docs/zh/ide/User-guide/Overview |
| Plan Mode Guide | https://www.codebuddy.ai/docs/zh/ide/Features/Plan-Mode |

### Deployment

| Resource | Link |
|----------|------|
| Render Docs | https://render.com/docs |
| Vercel Docs | https://vercel.com/docs |
| EdgeOne Pages | https://cloud.tencent.com/product/eopages |

---

*Built with CodeBuddy — Tencent Cloud's AI Coding Assistant*
*Powered by TCCC — Tencent Cloud Contact Center*
