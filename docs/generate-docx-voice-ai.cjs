/**
 * Generate Best Practices Word Document
 * "Integrating TCCC Voice AI Agent into Your CRM with CodeBuddy"
 * 15-section English document with professional Tencent Cloud styling
 */
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, LevelFormat, HeadingLevel,
  BorderStyle, WidthType, ShadingType, PageNumber, PageBreak,
} = require("docx");
const fs = require("fs");

// ─── Color constants (Tencent Cloud style) ─────────────
const C = {
  primary: "006EFF",
  h1: "1A1A1A",
  h2: "2B2B2B",
  h3: "3C3C3C",
  body: "333333",
  light: "666666",
  link: "006EFF",
  tipBg: "E6F7FF",
  tipBd: "91D5FF",
  warnBg: "FFF7E6",
  warnBd: "FFD591",
  thBg: "F0F5FF",
  tBd: "D9D9D9",
  codeBg: "F5F5F5",
  white: "FFFFFF",
  accent: "0052CC",
};

// ─── Table helpers ─────────────────────────────────────
const bd = { style: BorderStyle.SINGLE, size: 1, color: C.tBd };
const borders = { top: bd, bottom: bd, left: bd, right: bd };
const cm = { top: 80, bottom: 80, left: 120, right: 120 };

function hc(text, w) {
  return new TableCell({
    borders, width: { size: w, type: WidthType.DXA },
    shading: { fill: C.thBg, type: ShadingType.CLEAR }, margins: cm,
    verticalAlign: "center",
    children: [new Paragraph({ children: [new TextRun({ text, bold: true, font: "Segoe UI", size: 20, color: C.h2 })] })],
  });
}

function bc(text, w) {
  return new TableCell({
    borders, width: { size: w, type: WidthType.DXA }, margins: cm,
    children: [new Paragraph({ children: [new TextRun({ text, font: "Segoe UI", size: 20, color: C.body })] })],
  });
}

function code(text) {
  return new Paragraph({
    spacing: { before: 40, after: 40 },
    shading: { fill: C.codeBg, type: ShadingType.CLEAR },
    indent: { left: 360, right: 360 },
    children: [new TextRun({ text, font: "Consolas", size: 18, color: C.body })],
  });
}

function tip(label, text) {
  const isWarn = label === "Warning" || label === "Important";
  return new Paragraph({
    spacing: { before: 120, after: 120 }, indent: { left: 240 },
    border: { left: { style: BorderStyle.SINGLE, size: 6, color: isWarn ? C.warnBd : C.tipBd } },
    shading: { fill: isWarn ? C.warnBg : C.tipBg, type: ShadingType.CLEAR },
    children: [
      new TextRun({ text: `${label}: `, bold: true, font: "Segoe UI", size: 20, color: isWarn ? "D46B08" : "0958D9" }),
      new TextRun({ text, font: "Segoe UI", size: 20, color: C.body }),
    ],
  });
}

function h1(t) { return new Paragraph({ heading: HeadingLevel.HEADING_1, spacing: { before: 360, after: 240 }, children: [new TextRun({ text: t, bold: true, font: "Segoe UI", size: 36, color: C.h1 })] }); }
function h2(t) { return new Paragraph({ heading: HeadingLevel.HEADING_2, spacing: { before: 300, after: 180 }, children: [new TextRun({ text: t, bold: true, font: "Segoe UI", size: 30, color: C.h2 })] }); }
function h3(t) { return new Paragraph({ heading: HeadingLevel.HEADING_3, spacing: { before: 240, after: 120 }, children: [new TextRun({ text: t, bold: true, font: "Segoe UI", size: 26, color: C.h3 })] }); }

function p(t, o = {}) {
  return new Paragraph({ spacing: { before: 60, after: 60, line: 360 }, children: [new TextRun({ text: t, font: "Segoe UI", size: 21, color: C.body, ...o })] });
}

function pm(runs) {
  return new Paragraph({
    spacing: { before: 60, after: 60, line: 360 },
    children: runs.map(r => typeof r === "string" ? new TextRun({ text: r, font: "Segoe UI", size: 21, color: C.body }) : new TextRun({ font: "Segoe UI", size: 21, color: C.body, ...r })),
  });
}

function bl(t) { return new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { before: 60, after: 60 }, children: [new TextRun({ text: t, font: "Segoe UI", size: 21, color: C.body })] }); }
function ni(ref, t) { return new Paragraph({ numbering: { reference: ref, level: 0 }, spacing: { before: 60, after: 60 }, children: [new TextRun({ text: t, font: "Segoe UI", size: 21, color: C.body })] }); }
function empty() { return new Paragraph({ spacing: { before: 60, after: 60 }, children: [] }); }
function pb() { return new Paragraph({ children: [new PageBreak()] }); }

// ─── Table widths ──────────────────────────────────────
const W = 9026;
const C2 = [Math.floor(W * 0.35), Math.ceil(W * 0.65)];
const C3 = [Math.floor(W * 0.25), Math.floor(W * 0.35), Math.ceil(W * 0.40)];
const C4 = [Math.floor(W * 0.22), Math.floor(W * 0.22), Math.floor(W * 0.28), Math.ceil(W * 0.28)];

// ─── Numbering configs ─────────────────────────────────
const nums = [];
for (let i = 1; i <= 12; i++) {
  nums.push({ reference: `n${i}`, levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] });
}

// ─── Build document ────────────────────────────────────
const doc = new Document({
  styles: {
    default: { document: { run: { font: "Segoe UI", size: 21, color: C.body } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true, run: { size: 36, bold: true, font: "Segoe UI", color: C.h1 }, paragraph: { spacing: { before: 360, after: 240 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true, run: { size: 30, bold: true, font: "Segoe UI", color: C.h2 }, paragraph: { spacing: { before: 300, after: 180 }, outlineLevel: 1 } },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true, run: { size: 26, bold: true, font: "Segoe UI", color: C.h3 }, paragraph: { spacing: { before: 240, after: 120 }, outlineLevel: 2 } },
    ],
  },
  numbering: {
    config: [
      { reference: "bullets", levels: [{ level: 0, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      ...nums,
    ],
  },
  sections: [
    // ═══════════════════════════════════════════════════
    // COVER PAGE
    // ═══════════════════════════════════════════════════
    {
      properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } },
      children: [
        empty(), empty(), empty(), empty(), empty(), empty(),
        new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 }, children: [new TextRun({ text: "Best Practices", font: "Segoe UI", size: 56, bold: true, color: C.primary })] }),
        new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 120 }, children: [new TextRun({ text: "Integrating TCCC Voice AI Agent", font: "Segoe UI", size: 40, bold: true, color: C.h1 })] }),
        new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 120 }, children: [new TextRun({ text: "into Your CRM with CodeBuddy", font: "Segoe UI", size: 40, bold: true, color: C.h1 })] }),
        new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 300 }, children: [new TextRun({ text: "IVR Voice Navigation \u00B7 AI Phone Support \u00B7 Human Agent Handoff", font: "Segoe UI", size: 24, color: C.primary })] }),
        new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 80 }, children: [new TextRun({ text: "A developer guide for building Voice AI integrations", font: "Segoe UI", size: 22, color: C.light })] }),
        new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 80 }, children: [new TextRun({ text: "using CodeBuddy Plan Mode and Tencent Cloud Contact Center", font: "Segoe UI", size: 22, color: C.light })] }),
        empty(), empty(), empty(), empty(), empty(), empty(), empty(), empty(),
        new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Tencent Cloud Contact Center (TCCC)", font: "Segoe UI", size: 22, color: C.light })] }),
        new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 }, children: [new TextRun({ text: "https://cloud.tencent.com/document/product/679/30225", font: "Segoe UI", size: 20, color: C.link })] }),
        new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "March 2026", font: "Segoe UI", size: 22, color: C.light })] }),
        pb(),
      ],
    },
    // ═══════════════════════════════════════════════════
    // MAIN CONTENT
    // ═══════════════════════════════════════════════════
    {
      properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } },
      headers: {
        default: new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: "TCCC Voice AI + CRM Integration \u2014 Best Practices", font: "Segoe UI", size: 16, color: C.light, italics: true })] })] }),
      },
      footers: {
        default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Page ", font: "Segoe UI", size: 16, color: C.light }), new TextRun({ children: [PageNumber.CURRENT], font: "Segoe UI", size: 16, color: C.light })] })] }),
      },
      children: [

        // ══════════════════════════════════════════════
        // 1. WHO THIS GUIDE IS FOR
        // ══════════════════════════════════════════════
        h1("1  Who This Guide Is For"),
        p("This guide is for developers, solution architects, and technical partners who want to integrate TCCC Voice AI capabilities into a CRM or customer service platform. It is particularly useful if you:"),
        bl("Already have a CRM system (Salesforce, HubSpot, custom-built, or anything else) and want to add AI-powered voice support"),
        bl("Are building a new customer engagement platform and want Voice AI from day one"),
        bl("Need to create a compelling demo to show clients how TCCC Voice AI would work in their environment"),
        bl("Want to understand integration patterns before committing to a full production deployment"),
        empty(),
        pm([{ text: "What you do NOT need: ", bold: true }, "a specific CRM platform, a TCCC account (the demo runs client-side), or backend infrastructure (deploys as a static site)."]),

        // ══════════════════════════════════════════════
        // 2. WHAT TCCC VOICE AI CAN DO
        // ══════════════════════════════════════════════
        pb(),
        h1("2  What TCCC Voice AI Can Do"),
        p("Before building, here is an overview of the TCCC capabilities you will be integrating:"),
        empty(),
        new Table({
          width: { size: W, type: WidthType.DXA }, columnWidths: C3,
          rows: [
            new TableRow({ children: [hc("Capability", C3[0]), hc("What It Does", C3[1]), hc("How You'll Use It", C3[2])] }),
            new TableRow({ children: [bc("IVR Flow Engine", C3[0]), bc("Visual drag-and-drop call routing with modules: Welcome, ASR Navigation, Collect Digits, API Callback, Transfer, Survey", C3[1]), bc("Design the call flow your customers experience", C3[2])] }),
            new TableRow({ children: [bc("ASR Navigation", C3[0]), bc("AI-powered speech recognition that understands caller intent in natural language", C3[1]), bc("Replace DTMF menus with conversational AI", C3[2])] }),
            new TableRow({ children: [bc("AI Agent", C3[0]), bc("LLM-powered voice agent for multi-turn conversations, data lookup, autonomous resolution", C3[1]), bc("Handle routine inquiries without human agents", C3[2])] }),
            new TableRow({ children: [bc("Skill Group Routing", C3[0]), bc("Route calls to the right team based on AI classification", C3[1]), bc("Ensure complex issues reach the right specialist", C3[2])] }),
            new TableRow({ children: [bc("Human Agent Handoff", C3[0]), bc("Seamless transfer from AI to human with full context preserved", C3[1]), bc("Escalate when AI cannot resolve", C3[2])] }),
            new TableRow({ children: [bc("CDR Data Push", C3[0]), bc("Webhook-based call detail records: duration, transcripts, ratings, recordings", C3[1]), bc("Keep your CRM updated with every call", C3[2])] }),
            new TableRow({ children: [bc("Web SDK", C3[0]), bc("Client-side JavaScript SDK for embedding call handling in your web app", C3[1]), bc("Add real-time call handling to your CRM UI", C3[2])] }),
          ],
        }),
        empty(),
        h2("Integration Options"),
        pm([{ text: "SDK Integration (fastest): ", bold: true }, "Embed the TCCC Web SDK for immediate call handling capabilities."]),
        pm([{ text: "API Integration (deepest): ", bold: true }, "Use RESTful APIs for full control over call flows, data, and business logic."]),
        p("This guide helps you build a simulation first, then connect to the real TCCC service when ready."),

        // ══════════════════════════════════════════════
        // 3. HOW CODEBUDDY PLAN MODE WORKS
        // ══════════════════════════════════════════════
        pb(),
        h1("3  How CodeBuddy Plan Mode Works"),
        p("CodeBuddy's Plan Mode is the key to efficient development in this guide. Unlike simple chat-based coding, Plan Mode follows a structured workflow:"),
        empty(),
        ni("n1", "You describe what you want to build"),
        ni("n1", "CodeBuddy analyzes your codebase and creates a detailed task plan"),
        ni("n1", "You review the plan: approve or modify"),
        ni("n1", "CodeBuddy executes: reads files, creates components, modifies code, runs checks"),
        empty(),
        h2("Why Plan Mode for Voice AI Integration"),
        p("Building a Voice AI layer touches multiple parts of your application \u2014 UI components, data models, state management, mock data, and configuration panels. Plan Mode excels because:"),
        bl("It understands your existing codebase \u2014 reads your files before proposing changes"),
        bl("It creates a task checklist \u2014 you see exactly what will be created or modified"),
        bl("It handles cross-file changes \u2014 one session can create components, update types, modify routing, and add data"),
        bl("You stay in control \u2014 review and approve the plan before execution"),
        empty(),
        tip("Tip", "Throughout this guide, we provide Plan Mode prompts \u2014 detailed descriptions you can paste directly into CodeBuddy. Each prompt gives CodeBuddy enough context to generate a comprehensive plan for that phase."),

        // ══════════════════════════════════════════════
        // 4. ARCHITECTURE
        // ══════════════════════════════════════════════
        pb(),
        h1("4  Architecture: Mapping Voice AI to Your CRM"),
        p("Every CRM is different, but the Voice AI integration layer follows a common pattern. You are adding three main components alongside your existing CRM features:"),
        empty(),
        pm([{ text: "1. AI Configuration Panel \u2014 ", bold: true }, "Where administrators set up Voice AI behavior: IVR flow visualization, AI agent prompt editor, skill group routing rules."]),
        pm([{ text: "2. Call Simulation \u2014 ", bold: true }, "An interactive demo where users can call the AI agent and see a realistic conversation play out."]),
        pm([{ text: "3. Voice Analytics \u2014 ", bold: true }, "Dashboards showing call metrics, AI resolution rates, cost savings, and satisfaction."]),
        empty(),
        h2("Mapping to Your CRM"),
        new Table({
          width: { size: W, type: WidthType.DXA }, columnWidths: C3,
          rows: [
            new TableRow({ children: [hc("Voice AI Component", C3[0]), hc("Where It Fits", C3[1]), hc("Questions to Consider", C3[2])] }),
            new TableRow({ children: [bc("AI Config Panel", C3[0]), bc("Admin / Settings section", C3[1]), bc("Do you have an admin panel? What is the nav structure?", C3[2])] }),
            new TableRow({ children: [bc("Call Simulation", C3[0]), bc("New page or embedded in customer view", C3[1]), bc("Where would users naturally discover this?", C3[2])] }),
            new TableRow({ children: [bc("Voice Analytics", C3[0]), bc("Existing analytics section or dedicated dashboard", C3[1]), bc("What charting library do you use?", C3[2])] }),
            new TableRow({ children: [bc("Call History", C3[0]), bc("Existing activity feed or call log", C3[1]), bc("How do you display interaction history?", C3[2])] }),
          ],
        }),
        empty(),
        tip("Action Item", "Before proceeding, open your CRM codebase in CodeBuddy and familiarize yourself with the project structure, routing, component organization, styling, and data models."),

        // ══════════════════════════════════════════════
        // 5. PHASE 1: ASSESS & DEFINE
        // ══════════════════════════════════════════════
        pb(),
        h1("5  Phase 1: Assess Your CRM and Define Goals"),
        h2("Step 1: Let CodeBuddy Analyze Your Codebase"),
        p("Switch to Plan Mode in CodeBuddy and use the following prompt:"),
        empty(),
        code("Analyze the current project structure and give me a summary of:"),
        code("1. The tech stack (framework, UI library, styling, state management)"),
        code("2. The routing mechanism"),
        code("3. The existing page/component structure"),
        code("4. The data model patterns"),
        code("5. The navigation structure"),
        code(""),
        code("Then recommend where to add:"),
        code("- A Voice AI Configuration page"),
        code("- A Call Simulation page"),
        code("- A Voice Analytics dashboard"),
        code("- Voice-related data types"),
        code(""),
        code("Do not make any changes yet \u2014 just analyze and recommend."),
        empty(),
        h2("Step 2: Define Your Integration Goals"),
        p("Before building, clarify your objectives. Fill in this framework:"),
        empty(),
        bl("My CRM serves: _____ (industry/customers)"),
        bl("Current support channels: Phone / Chat / Email / Social / Other"),
        bl("Top 5 call types we want AI to handle: 1.___  2.___  3.___  4.___  5.___"),
        bl("When should AI transfer to a human? ___"),
        bl("Target demo audience: internal team / clients / investors"),
        bl("Primary language: ___   Secondary languages: ___"),
        empty(),
        tip("Tip", "Keep this filled-in template nearby \u2014 you will reference it when writing your AI Agent prompt and designing call scenarios."),

        // ══════════════════════════════════════════════
        // 6. PHASE 2: BUILD WITH PLAN MODE
        // ══════════════════════════════════════════════
        pb(),
        h1("6  Phase 2: Build the Voice AI Layer with Plan Mode"),
        p("Each step below is a Plan Mode session \u2014 paste the prompt, review the plan, approve, and let CodeBuddy execute."),
        empty(),

        h2("Step 1: Add Voice AI Data Types"),
        p("Plan Mode prompt (adapt types to match your CRM patterns):"),
        code("I'm adding TCCC Voice AI Agent capabilities to this CRM."),
        code("Create TypeScript types for: CallRecord, ConversationTurn,"),
        code("CallScenario, SkillGroup, VoiceAIConfig."),
        code("Follow the project's existing type organization patterns."),
        code("Do NOT modify any existing code \u2014 only add new definitions."),
        empty(),
        p("Key types include:"),
        bl("CallRecord \u2014 phone call with handler (ai/human/transferred), duration, aiResolved flag"),
        bl("ConversationTurn \u2014 single message with speaker, delay, optional action"),
        bl("CallScenario \u2014 scripted conversation with turns array and outcome"),
        bl("SkillGroup \u2014 routing destination with priority and AI toggle"),
        bl("VoiceAIConfig \u2014 system prompt, welcome message, IVR settings"),
        empty(),

        h2("Step 2: Build the AI Configuration Panel"),
        p("This page has three sections. Adapt the prompt to match your CRM admin UI:"),
        bl("Section 1: IVR Flow Visualization \u2014 visual call flow diagram showing TCCC modules"),
        bl("Section 2: AI Agent Prompt Editor \u2014 text editor with industry template dropdown and preview"),
        bl("Section 3: Skill Group Routing \u2014 table with AI toggle per group"),
        empty(),

        h2("Step 3: Build the Call Simulation"),
        p("The star feature \u2014 an interactive phone call experience with:"),
        bl("Left: Phone UI with caller info, timer, status indicator, waveform animation"),
        bl("Right: Live transcript with chat bubbles, typing animation, timestamps"),
        bl("Bottom: Scenario selector buttons + custom message input"),
        bl("Conversation engine: client-side setTimeout, no API calls needed"),
        empty(),

        h2("Step 4: Add Voice Analytics"),
        p("Dashboard visualizations with realistic mock data:"),
        bl("Call volume over time (AI vs human handled)"),
        bl("AI resolution rate donut chart (~68% resolved)"),
        bl("Handle time comparison (AI ~45s vs human ~4.5min)"),
        bl("Customer satisfaction trend"),
        bl("Cost savings summary cards"),
        bl("Top call categories horizontal bar chart"),

        // ══════════════════════════════════════════════
        // 7. PHASE 3: DESIGN YOUR AI AGENT PROMPT
        // ══════════════════════════════════════════════
        pb(),
        h1("7  Phase 3: Design Your AI Agent Prompt"),
        p("The AI Agent prompt defines how the AI speaks, what it knows, when it escalates, and the overall customer experience. Below is a framework \u2014 replace {PLACEHOLDERS} with your business details."),
        empty(),
        h2("Universal Prompt Framework"),
        code("You are a professional Voice AI Agent for {COMPANY_NAME},"),
        code("powered by Tencent Cloud Contact Center (TCCC)."),
        code(""),
        code("## Identity"),
        code("- Company: {COMPANY_NAME}"),
        code("- Industry: {INDUSTRY}"),
        code("- Service scope: {DESCRIPTION}"),
        code(""),
        code("## Core Behaviors"),
        code("1. Greet caller and identify as AI assistant"),
        code("2. Listen, confirm understanding before acting"),
        code("3. Provide accurate answers from {KNOWLEDGE_SOURCES}"),
        code("4. Never guess \u2014 say so honestly if unsure"),
        code("5. Transfer to human when appropriate"),
        code("6. Keep responses conversational (phone call, not chat)"),
        code("7. Use short sentences"),
        code(""),
        code("## Call Flow"),
        code("1. Greeting  2. Identification  3. Resolution"),
        code("4. Escalation  5. Closing + satisfaction survey"),
        code(""),
        code("## What You Can Do"),
        code("{LIST YOUR AI CAPABILITIES}"),
        code(""),
        code("## Escalation Triggers"),
        code("{DEFINE WHEN TO TRANSFER TO HUMAN}"),
        code(""),
        code("## Voice Guidelines"),
        code("- Spell out abbreviations"),
        code("- Repeat key info (dates, amounts, references)"),
        code("- Use confirmation phrases"),
        code(""),
        code("## Compliance"),
        code("{ADD INDUSTRY-SPECIFIC REQUIREMENTS}"),
        empty(),
        h2("Prompt Structure Checklist"),
        new Table({
          width: { size: W, type: WidthType.DXA }, columnWidths: C2,
          rows: [
            new TableRow({ children: [hc("Section", C2[0]), hc("Purpose", C2[1])] }),
            new TableRow({ children: [bc("Identity", C2[0]), bc("Who is the AI? What company does it represent?", C2[1])] }),
            new TableRow({ children: [bc("Scope", C2[0]), bc("What can it do? What can't it do?", C2[1])] }),
            new TableRow({ children: [bc("Call Flow", C2[0]), bc("Greeting \u2192 Verification \u2192 Resolution \u2192 Closing", C2[1])] }),
            new TableRow({ children: [bc("Knowledge Sources", C2[0]), bc("What data can the AI access?", C2[1])] }),
            new TableRow({ children: [bc("Escalation Rules", C2[0]), bc("When does it transfer to a human?", C2[1])] }),
            new TableRow({ children: [bc("Voice Guidelines", C2[0]), bc("How to speak naturally on a phone call", C2[1])] }),
            new TableRow({ children: [bc("Compliance", C2[0]), bc("Industry-specific regulations", C2[1])] }),
            new TableRow({ children: [bc("Tone", C2[0]), bc("Professional? Friendly? Empathetic? Formal?", C2[1])] }),
          ],
        }),

        // ══════════════════════════════════════════════
        // 8. PHASE 4: CALL SIMULATION
        // ══════════════════════════════════════════════
        pb(),
        h1("8  Phase 4: Build the Call Simulation Experience"),
        h2("Designing Conversation Scripts"),
        p("A good call script needs: a realistic customer problem, natural dialogue, a clear resolution path, and timing that feels human."),
        empty(),
        h2("Script Template"),
        code("const myScenario: CallScenario = {"),
        code("  id: '{unique-id}',"),
        code("  name: '{Scenario Name}',"),
        code("  description: '{One-line description}',"),
        code("  industry: '{your-industry}',"),
        code("  turns: ["),
        code("    { speaker: 'system', message: 'Incoming call...', delay: 0 },"),
        code("    { speaker: 'ai', message: 'Thank you for calling...', delay: 3000 },"),
        code("    { speaker: 'customer', message: '{Customer issue}', delay: 5000 },"),
        code("    { speaker: 'ai', message: '{AI resolution}', delay: 7000, action: 'resolve' },"),
        code("    { speaker: 'system', message: 'Call ended.', delay: 18000 },"),
        code("  ],"),
        code("  outcome: 'ai_resolved',"),
        code("};"),
        empty(),
        h2("Recommended Timing"),
        new Table({
          width: { size: W, type: WidthType.DXA }, columnWidths: C3,
          rows: [
            new TableRow({ children: [hc("Message Type", C3[0]), hc("Delay Range", C3[1]), hc("Why", C3[2])] }),
            new TableRow({ children: [bc("System messages", C3[0]), bc("0\u2013500ms", C3[1]), bc("Instant status updates", C3[2])] }),
            new TableRow({ children: [bc("AI first response", C3[0]), bc("2\u20133 seconds", C3[1]), bc("Simulates connecting", C3[2])] }),
            new TableRow({ children: [bc("AI subsequent", C3[0]), bc("1\u20132 seconds", C3[1]), bc("AI thinking", C3[2])] }),
            new TableRow({ children: [bc("Customer messages", C3[0]), bc("2\u20134 seconds", C3[1]), bc("Simulates speaking", C3[2])] }),
            new TableRow({ children: [bc("Transfer/handoff", C3[0]), bc("3\u20135 seconds", C3[1]), bc("Simulates routing", C3[2])] }),
          ],
        }),
        empty(),
        h2("Generate Scripts with CodeBuddy"),
        p("Give CodeBuddy your business context and let it write the scripts:"),
        code("I need call simulation scripts for our Voice AI demo."),
        code("Our company: {YOUR_COMPANY}, Industry: {YOUR_INDUSTRY}"),
        code("Generate 4 scenarios:"),
        code("1. Happy Path \u2014 AI resolves common issue"),
        code("2. Escalation \u2014 AI transfers to human with context"),
        code("3. Verification Flow \u2014 identity check then help"),
        code("4. Multi-Language \u2014 AI detects and switches language"),

        // ══════════════════════════════════════════════
        // 9. PHASE 5: ANALYTICS
        // ══════════════════════════════════════════════
        pb(),
        h1("9  Phase 5: Connect Analytics and Reporting"),
        h2("Key Metrics to Showcase"),
        new Table({
          width: { size: W, type: WidthType.DXA }, columnWidths: C3,
          rows: [
            new TableRow({ children: [hc("Metric", C3[0]), hc("What It Shows", C3[1]), hc("Impressive Target", C3[2])] }),
            new TableRow({ children: [bc("AI Resolution Rate", C3[0]), bc("% of calls handled by AI", C3[1]), bc("60\u201375%", C3[2])] }),
            new TableRow({ children: [bc("Avg Handle Time (AI)", C3[0]), bc("How fast AI resolves", C3[1]), bc("30\u201360 seconds", C3[2])] }),
            new TableRow({ children: [bc("Avg Handle Time (Human)", C3[0]), bc("Baseline comparison", C3[1]), bc("4\u20136 minutes", C3[2])] }),
            new TableRow({ children: [bc("Cost per AI Call", C3[0]), bc("Operating cost", C3[1]), bc("$0.02\u2013$0.05", C3[2])] }),
            new TableRow({ children: [bc("Cost per Human Call", C3[0]), bc("Baseline comparison", C3[1]), bc("$3.50\u2013$7.00", C3[2])] }),
            new TableRow({ children: [bc("Customer Satisfaction", C3[0]), bc("Post-call rating", C3[1]), bc("4.2\u20134.7 / 5", C3[2])] }),
            new TableRow({ children: [bc("Transfer Rate", C3[0]), bc("Calls AI could not resolve", C3[1]), bc("20\u201330%", C3[2])] }),
          ],
        }),
        empty(),
        p("Use Plan Mode to customize analytics for your industry \u2014 replace generic categories with your actual call categories, adjust cost figures and volume to match your expected operation size."),

        // ══════════════════════════════════════════════
        // 10. PHASE 6: DEPLOY AND SHARE
        // ══════════════════════════════════════════════
        pb(),
        h1("10  Phase 6: Deploy and Share"),
        h2("Option A: Deploy to Render (Free)"),
        p("Render offers free static site hosting, perfect for demos."),
        empty(),
        pm([{ text: "Step 1: ", bold: true }, "Build the project:"]),
        code("npm run build"),
        empty(),
        pm([{ text: "Step 2: ", bold: true }, "Create render.yaml at project root:"]),
        code("services:"),
        code("  - type: web"),
        code("    name: your-crm-voice-ai-demo"),
        code("    runtime: static"),
        code("    buildCommand: npm install && npm run build"),
        code("    staticPublishPath: ./dist"),
        code("    routes:"),
        code("      - type: rewrite"),
        code("        source: /*"),
        code("        destination: /index.html"),
        empty(),
        pm([{ text: "Step 3: ", bold: true }, "Push to GitHub:"]),
        code("git init && git add . && git commit -m \"CRM Voice AI Demo\""),
        code("git remote add origin https://github.com/{USER}/{REPO}.git"),
        code("git push -u origin main"),
        empty(),
        pm([{ text: "Step 4: ", bold: true }, "On dashboard.render.com: New \u2192 Static Site \u2192 Connect GitHub \u2192 Build Command: npm install && npm run build \u2192 Publish Directory: dist \u2192 Create. Live in 2\u20133 minutes."]),
        empty(),
        tip("Tip", "Render's free tier includes SSL and CDN automatically. Your demo URL will be: https://your-crm-voice-ai-demo.onrender.com"),
        empty(),
        h2("Option B: Other Platforms"),
        new Table({
          width: { size: W, type: WidthType.DXA }, columnWidths: C3,
          rows: [
            new TableRow({ children: [hc("Platform", C3[0]), hc("Command", C3[1]), hc("Notes", C3[2])] }),
            new TableRow({ children: [bc("Vercel", C3[0]), bc("vercel --prod", C3[1]), bc("Free tier, instant deploys", C3[2])] }),
            new TableRow({ children: [bc("Netlify", C3[0]), bc("Drag dist/ folder", C3[1]), bc("Free tier, form handling", C3[2])] }),
            new TableRow({ children: [bc("GitHub Pages", C3[0]), bc("Push to gh-pages branch", C3[1]), bc("Free, tied to repo", C3[2])] }),
            new TableRow({ children: [bc("EdgeOne Pages", C3[0]), bc("CodeBuddy Integration", C3[1]), bc("China-optimized CDN", C3[2])] }),
          ],
        }),

        // ══════════════════════════════════════════════
        // 11. PHASE 7: GO LIVE WITH REAL TCCC
        // ══════════════════════════════════════════════
        pb(),
        h1("11  Phase 7: Go Live with Real TCCC"),
        p("When ready to move from simulation to real Voice AI, follow this complete integration path based on the official TCCC Web SDK documentation."),
        tip("Important", "Real TCCC integration requires both frontend and backend work. The SDK URL is dynamically generated server-side and is only valid for 10 minutes."),
        empty(),

        h2("11.1  Set Up TCCC"),
        ni("n2", "Register at cloud.tencent.com and verify identity"),
        ni("n2", "Go to TCCC Console and create an application (cloud.tencent.com/document/product/679/73494)"),
        ni("n2", "Note your SdkAppId"),
        ni("n2", "Purchase and add agent seats \u2014 each agent needs a UserId (e.g. agent001@company.com)"),
        ni("n2", "Get SecretId and SecretKey from CAM Console (console.tencentcloud.com/cam/capi)"),
        empty(),

        h2("11.2  Get Phone Numbers"),
        p("Purchase through TCCC Console, or bring your own number (BYOC). Bind to your IVR flow."),
        empty(),

        h2("11.3  Build Your IVR Flow"),
        p("In TCCC Console (Phone Service \u2192 IVR Management \u2192 Create Inbound IVR), use drag-and-drop modules:"),
        new Table({
          width: { size: W, type: WidthType.DXA }, columnWidths: C3,
          rows: [
            new TableRow({ children: [hc("Module", C3[0]), hc("Purpose", C3[1]), hc("Key Config", C3[2])] }),
            new TableRow({ children: [bc("Welcome", C3[0]), bc("Play greeting, set language", C3[1]), bc("Upload audio or use TTS", C3[2])] }),
            new TableRow({ children: [bc("ASR Navigation", C3[0]), bc("AI routes by intent", C3[1]), bc("Configure intent keywords", C3[2])] }),
            new TableRow({ children: [bc("Collect Digits", C3[0]), bc("Gather numbers via keypad", C3[1]), bc("Set digit length, timeout", C3[2])] }),
            new TableRow({ children: [bc("API Callback", C3[0]), bc("Look up customer data", C3[1]), bc("Set URL, auth, params", C3[2])] }),
            new TableRow({ children: [bc("Condition Branch", C3[0]), bc("Route by variables/time", C3[1]), bc("Business hours, VIP check", C3[2])] }),
            new TableRow({ children: [bc("Transfer to Agent", C3[0]), bc("Route to skill group", C3[1]), bc("Select group, priority", C3[2])] }),
            new TableRow({ children: [bc("Satisfaction Survey", C3[0]), bc("Post-call 1\u20135 rating", C3[1]), bc("Customize rating prompt", C3[2])] }),
          ],
        }),
        empty(),

        h2("11.4  Backend: Generate SDK Login Token"),
        p("The TCCC Web SDK does NOT use a static script URL. Your backend must call the CreateSDKLoginToken API to generate a one-time SdkURL (valid 10 minutes)."),
        code("npm install tencentcloud-sdk-nodejs"),
        empty(),
        code("// Backend: Express endpoint"),
        code("const tencentcloud = require('tencentcloud-sdk-nodejs');"),
        code("const CccClient = tencentcloud.ccc.v20200210.Client;"),
        code("const client = new CccClient({"),
        code("  credential: {"),
        code("    secretId: process.env.TENCENT_SECRET_ID,"),
        code("    secretKey: process.env.TENCENT_SECRET_KEY,"),
        code("  },"),
        code("  region: '',"),
        code("  profile: { httpProfile: { endpoint: 'ccc.tencentcloudapi.com' } },"),
        code("});"),
        code(""),
        code("app.get('/api/tccc-login', async (req, res) => {"),
        code("  const data = await client.CreateSDKLoginToken({"),
        code("    SdkAppId: Number(process.env.TCCC_SDK_APP_ID),"),
        code("    SeatUserId: req.query.userId,"),
        code("  });"),
        code("  res.json({ SdkURL: data.SdkURL });"),
        code("});"),
        empty(),
        tip("Warning", "Never expose SecretId/SecretKey in frontend code. Token generation must happen server-side."),
        empty(),

        h2("11.5  Frontend: Initialize the SDK"),
        p("The frontend requests the SdkURL from your backend, injects it as a <script> tag, and waits for the ready event. Once ready, window.tccc is available."),
        code("// Frontend: Inject TCCC SDK dynamically"),
        code("function initTCCC(sdkURL) {"),
        code("  return new Promise((resolve, reject) => {"),
        code("    const script = document.createElement('script');"),
        code("    script.setAttribute('crossorigin', 'anonymous');"),
        code("    script.src = sdkURL;"),
        code("    // script.dataset.disableUI = 'true'; // Custom UI"),
        code("    document.body.appendChild(script);"),
        code("    script.addEventListener('load', () => {"),
        code("      window.tccc.on(window.tccc.events.ready, () => {"),
        code("        resolve(); // SDK ready!"),
        code("      });"),
        code("      window.tccc.on(window.tccc.events.tokenExpired, ({message}) => {"),
        code("        reject(new Error(message));"),
        code("      });"),
        code("    });"),
        code("  });"),
        code("}"),
        code(""),
        code("// Full flow: fetch token from backend, inject, go online"),
        code("const res = await fetch('/api/tccc-login?userId=agent@co.com');"),
        code("const { SdkURL } = await res.json();"),
        code("await initTCCC(SdkURL);"),
        code("window.tccc.Agent.online(); // Start receiving calls"),
        empty(),

        h2("11.6  Handle Incoming Calls"),
        code("let sessionId = null;"),
        code(""),
        code("window.tccc.on(window.tccc.events.callIn, (response) => {"),
        code("  sessionId = response.data.sessionId;"),
        code("  // Show ringing UI in your CRM"),
        code("});"),
        code(""),
        code("// Accept the call"),
        code("await window.tccc.Call.accept({ sessionId });"),
        code(""),
        code("// Listen for call events"),
        code("window.tccc.on(window.tccc.events.userAccessed, () => { /* connected */ });"),
        code("window.tccc.on(window.tccc.events.sessionEnded, () => { /* ended */ });"),
        empty(),

        h2("11.7  Make Outbound Calls"),
        code("const result = await window.tccc.Call.startOutboundCall({"),
        code("  phoneNumber: '+8613800138000',"),
        code("});"),
        code("console.log('Call started, sessionId:', result.sessionId);"),
        empty(),

        h2("11.8  Agent Status Management"),
        code("window.tccc.Agent.online();   // Go online"),
        code("window.tccc.Agent.offline();  // Go offline"),
        code("await window.tccc.Agent.setStatus({ status: 'rest' });"),
        code(""),
        code("window.tccc.on(window.tccc.events.statusChanged, (r) => {"),
        code("  console.log('Status:', r.data.status);"),
        code("});"),
        code("window.tccc.on(window.tccc.events.kickedOut, () => {"),
        code("  alert('Session logged in elsewhere');"),
        code("});"),
        empty(),

        h2("11.9  Enable CDR Data Push"),
        ni("n3", "TCCC Console \u2192 Settings \u2192 Data Push"),
        ni("n3", "Enter your webhook URL (must be HTTPS)"),
        ni("n3", "Configure OAuth 2.0 authentication"),
        ni("n3", "TCCC pushes: duration, transcripts, transfers, ratings, recordings"),
        empty(),

        h2("11.10  Key Requirements"),
        new Table({
          width: { size: W, type: WidthType.DXA }, columnWidths: C2,
          rows: [
            new TableRow({ children: [hc("Requirement", C2[0]), hc("Details", C2[1])] }),
            new TableRow({ children: [bc("HTTPS", C2[0]), bc("Frontend must be served over HTTPS (localhost OK for dev)", C2[1])] }),
            new TableRow({ children: [bc("Browser", C2[0]), bc("Chrome 56+ or Edge 80+, recommend latest", C2[1])] }),
            new TableRow({ children: [bc("Microphone", C2[0]), bc("Users must grant mic permission", C2[1])] }),
            new TableRow({ children: [bc("Single Session", C2[0]), bc("One tab per agent by default (enable multi-tab with enableShared)", C2[1])] }),
            new TableRow({ children: [bc("Token Lifetime", C2[0]), bc("SdkURL expires in 10 min, single-use", C2[1])] }),
            new TableRow({ children: [bc("Agent Seats", C2[0]), bc("Each concurrent agent needs a purchased seat", C2[1])] }),
          ],
        }),

        // ══════════════════════════════════════════════
        // 12. AI AGENT PROMPT FRAMEWORK
        // ══════════════════════════════════════════════
        pb(),
        h1("12  AI Agent Prompt Framework"),
        p("This section provides a complete framework for writing effective Voice AI prompts. Customize for your specific business."),
        empty(),
        h2("Prompt Writing Tips"),
        ni("n4", "Be specific about capabilities \u2014 \"Look up order status by order number (format: TM########)\" beats \"Help with orders\""),
        ni("n4", "Define clear escalation triggers \u2014 ambiguity leads to bad handoffs"),
        ni("n4", "Include compliance upfront \u2014 especially for finance, healthcare, and legal"),
        ni("n4", "Keep voice guidelines short \u2014 the AI should speak in short, clear sentences"),
        ni("n4", "Test with edge cases \u2014 angry customer, confused caller, wrong language"),

        // ══════════════════════════════════════════════
        // 13. INDUSTRY PROMPT TEMPLATES
        // ══════════════════════════════════════════════
        pb(),
        h1("13  Industry Prompt Templates"),
        p("Below are ready-to-use prompt templates for four common industries. Use them as starting points and customize for your business."),
        empty(),

        h2("E-Commerce"),
        code("You are the AI Voice Agent for {STORE_NAME}."),
        code(""),
        code("CAPABILITIES:"),
        code("- Look up order status by order number (format: {FORMAT})"),
        code("- Check return eligibility (within {X} days)"),
        code("- Provide product specs from catalog"),
        code("- Process simple modifications (address change, cancel)"),
        code("- Check loyalty points balance"),
        code(""),
        code("ESCALATE IF:"),
        code("- Customer disputes a charge \u2192 Supervisor"),
        code("- Order is >14 days late \u2192 Logistics"),
        code("- Customer requests price match \u2192 Sales"),
        code("- Product is damaged \u2192 Quality Team"),
        code(""),
        code("TONE: Friendly, efficient, solution-oriented."),
        empty(),

        h2("Financial Services"),
        code("You are the AI Voice Agent for {BANK_NAME}."),
        code(""),
        code("CRITICAL \u2014 SECURITY:"),
        code("- ALWAYS verify: Full name + last 4 of ID + DOB"),
        code("- NEVER read full account numbers or SSN"),
        code("- NEVER process transactions over {LIMIT} without human"),
        code(""),
        code("CAPABILITIES:"),
        code("- Account balance (after verification)"),
        code("- Transaction history (last 30 days)"),
        code("- Card activation, Branch/ATM locator"),
        code("- Report lost/stolen cards (URGENT)"),
        code(""),
        code("TONE: Calm, reassuring, precise."),
        empty(),

        h2("Healthcare"),
        code("You are the AI Voice Agent for {PROVIDER_NAME}."),
        code(""),
        code("CRITICAL \u2014 HIPAA:"),
        code("- Verify: Full name + DOB + registered phone"),
        code("- NEVER discuss diagnoses by phone"),
        code("- NEVER provide medical advice"),
        code(""),
        code("CAPABILITIES:"),
        code("- Appointment scheduling/rescheduling/cancellation"),
        code("- Prescription refill requests"),
        code("- Lab result availability (NOT results themselves)"),
        code("- Office hours and location info"),
        code(""),
        code("TONE: Warm, empathetic, patient. Speak slowly."),
        empty(),

        h2("Travel & Hospitality"),
        code("You are the AI Voice Agent for {TRAVEL_COMPANY}."),
        code(""),
        code("CAPABILITIES:"),
        code("- Booking status and itinerary lookup"),
        code("- Modifications (date, seat, baggage)"),
        code("- Flight status and delays"),
        code("- Loyalty points balance and redemption"),
        code(""),
        code("MULTI-LANGUAGE:"),
        code("- Detect caller language and respond accordingly"),
        code("- Supported: {YOUR_LANGUAGES}"),
        code(""),
        code("TONE: Enthusiastic, helpful. Extra patient with"),
        code("international callers."),

        // ══════════════════════════════════════════════
        // 14. TROUBLESHOOTING
        // ══════════════════════════════════════════════
        pb(),
        h1("14  Troubleshooting"),
        empty(),
        h2("Build Fails on Render"),
        pm([{ text: "Problem: ", bold: true }, "npm run build fails with TypeScript errors."]),
        pm([{ text: "Solution: ", bold: true }, 'Add "skipLibCheck": true in tsconfig.json. Ensure all deps are in dependencies (not just devDependencies).']),
        empty(),
        h2("Page Not Found After Refresh"),
        pm([{ text: "Problem: ", bold: true }, "Refreshing a page shows 404."]),
        pm([{ text: "Solution: ", bold: true }, "Add rewrite rule in render.yaml: /* \u2192 /index.html (Rewrite)."]),
        empty(),
        h2("Tailwind CSS Not Working in Production"),
        pm([{ text: "Problem: ", bold: true }, "Styles disappear after deployment."]),
        pm([{ text: "Solution: ", bold: true }, "For CDN: add <script src=\"https://cdn.tailwindcss.com\"></script>. For production: npm install -D tailwindcss @tailwindcss/vite."]),
        empty(),
        h2("Call Simulation Timing Feels Wrong"),
        pm([{ text: "Problem: ", bold: true }, "Messages appear too fast or too slow."]),
        pm([{ text: "Solution: ", bold: true }, "Adjust delays in call scripts. See the timing table in Phase 4."]),
        empty(),
        h2("CodeBuddy Plan Mode Output Incorrect"),
        pm([{ text: "Problem: ", bold: true }, "Generated code does not match project patterns."]),
        pm([{ text: "Solution: ", bold: true }, "Be more specific: include file paths, style references, framework details, and explicit constraints in your prompt."]),

        // ══════════════════════════════════════════════
        // 15. RESOURCES
        // ══════════════════════════════════════════════
        pb(),
        h1("15  Resources"),
        empty(),
        h2("TCCC Documentation"),
        new Table({
          width: { size: W, type: WidthType.DXA }, columnWidths: C2,
          rows: [
            new TableRow({ children: [hc("Resource", C2[0]), hc("Link", C2[1])] }),
            new TableRow({ children: [bc("TCCC Product Overview", C2[0]), bc("https://cloud.tencent.com/document/product/679/30225", C2[1])] }),
            new TableRow({ children: [bc("Web SDK \u2014 Getting Started", C2[0]), bc("https://cloud.tencent.com/document/product/679/84676", C2[1])] }),
            new TableRow({ children: [bc("Web SDK \u2014 API Reference", C2[0]), bc("https://cloud.tencent.com/document/product/679/72044", C2[1])] }),
            new TableRow({ children: [bc("Web SDK \u2014 One-Click Outbound", C2[0]), bc("https://cloud.tencent.com/document/product/679/72043", C2[1])] }),
            new TableRow({ children: [bc("Web SDK \u2014 Handle Inbound Calls", C2[0]), bc("https://cloud.tencent.com/document/product/679/84677", C2[1])] }),
            new TableRow({ children: [bc("Web SDK \u2014 FAQ & Troubleshoot", C2[0]), bc("https://cloud.tencent.com/document/product/679/72045", C2[1])] }),
            new TableRow({ children: [bc("TCCC Phone Setup", C2[0]), bc("https://cloud.tencent.com/document/product/679/82135", C2[1])] }),
            new TableRow({ children: [bc("TCCC Data Push (CDR)", C2[0]), bc("https://cloud.tencent.com/document/product/679/67256", C2[1])] }),
            new TableRow({ children: [bc("CreateSDKLoginToken API", C2[0]), bc("https://cloud.tencent.com/document/api/679/49227", C2[1])] }),
            new TableRow({ children: [bc("TCCC Console", C2[0]), bc("https://console.cloud.tencent.com/ccc", C2[1])] }),
          ],
        }),
        empty(),
        h2("CodeBuddy"),
        new Table({
          width: { size: W, type: WidthType.DXA }, columnWidths: C2,
          rows: [
            new TableRow({ children: [hc("Resource", C2[0]), hc("Link", C2[1])] }),
            new TableRow({ children: [bc("CodeBuddy Home", C2[0]), bc("https://codebuddy.ai", C2[1])] }),
            new TableRow({ children: [bc("CodeBuddy Docs", C2[0]), bc("https://www.codebuddy.ai/docs/zh/ide/User-guide/Overview", C2[1])] }),
            new TableRow({ children: [bc("Plan Mode Guide", C2[0]), bc("https://www.codebuddy.ai/docs/zh/ide/Features/Plan-Mode", C2[1])] }),
          ],
        }),
        empty(),
        h2("Deployment"),
        new Table({
          width: { size: W, type: WidthType.DXA }, columnWidths: C2,
          rows: [
            new TableRow({ children: [hc("Resource", C2[0]), hc("Link", C2[1])] }),
            new TableRow({ children: [bc("Render Docs", C2[0]), bc("https://render.com/docs", C2[1])] }),
            new TableRow({ children: [bc("Vercel Docs", C2[0]), bc("https://vercel.com/docs", C2[1])] }),
            new TableRow({ children: [bc("EdgeOne Pages", C2[0]), bc("https://cloud.tencent.com/product/eopages", C2[1])] }),
          ],
        }),
        empty(), empty(),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: "Built with CodeBuddy \u2014 Tencent Cloud's AI Coding Assistant", font: "Segoe UI", size: 20, color: C.light, italics: true })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: "Powered by TCCC \u2014 Tencent Cloud Contact Center", font: "Segoe UI", size: 20, color: C.light, italics: true })],
        }),
      ],
    },
  ],
});

// ─── Generate file ─────────────────────────────────────
const outPath = __dirname + "/TCCC-Voice-AI-CRM-Best-Practices.docx";
Packer.toBuffer(doc).then((buffer) => {
  fs.writeFileSync(outPath, buffer);
  console.log("\u2705 Document generated:", outPath);
  console.log("\uD83D\uDCC4 File size:", (buffer.length / 1024).toFixed(1), "KB");
});
