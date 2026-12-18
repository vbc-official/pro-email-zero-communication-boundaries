import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "487",
  "slug": "pro-email-zero-communication-boundaries",
  "title": "Achieving Inbox Zero and Setting Healthy Async Response Boundaries",
  "description": "Implements a sustainable Inbox Zero triage workflow, automated filtering rules, canned response templates, and clear asynchronous communication boundaries.",
  "category": "Career, Productivity & Creator",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Inbox Volume & Tools",
      "detail": "Email/chat platforms (Gmail, Outlook, Slack, Teams) and current unread/inbox count."
    },
    {
      "field": "Role & Stakeholder Expectations",
      "detail": "Whether role involves customer support, leadership, engineering, or client-facing sales."
    },
    {
      "field": "Current Pain Points",
      "detail": "Main sources of clutter (newsletters, automated alerts, CC threads, after-hours pings)."
    },
    {
      "field": "Desired Response Windows",
      "detail": "Target check-in times and acceptable response SLAs (e.g., 24 hours for email, 4 hours for Slack)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Execute a Clean Inbox Bankruptcy Reset",
      "actions": [
        "Archive all messages older than 14-30 days into an 'Archive' folder (searchable, not deleted) to reach zero immediately.",
        "Triage only the remaining recent 14 days using rapid 4D sorting."
      ]
    },
    {
      "stepTitle": "Configure Automated Filters & Unsubscribe Rules",
      "actions": [
        "Create filters to auto-skip the inbox for notifications, receipts, CI/CD alerts, and newsletters (route to dedicated labels).",
        "Unsubscribe ruthlessly from any newsletter unopened in the last 30 days."
      ]
    },
    {
      "stepTitle": "Install the 4D Batch Processing Routine",
      "actions": [
        "Schedule 2-3 fixed 25-minute inbox windows daily and disable desktop/mobile badge notifications outside those windows.",
        "Process top-to-bottom using 4D: Delete/Archive, Do (<2 min reply), Delegate (forward + Waiting folder), Defer (move to 'Action Required' folder/task)."
      ]
    },
    {
      "stepTitle": "Build Canned Templates & Async Boundaries",
      "actions": [
        "Create 4-5 reusable snippets for common replies (scheduling, polite declines, status updates, clarifying questions).",
        "Draft an email signature/Slack bio note stating async hours and emergency phone/escalation protocol."
      ]
    },
    {
      "stepTitle": "Run Weekly Inbox & Boundary Hygiene",
      "actions": [
        "Review 'Waiting For' threads every Friday to nudge stalled items or close resolved loops.",
        "Unsubscribe from 3-5 newly accumulated low-value senders each week to prevent inbox creep."
      ]
    }
  ],
  "rules": [
    "4D Rule: Every opened email ends in Delete/Archive, Do (<2 min), Delegate, or Defer (never left sitting in Inbox).",
    "2-Folder Simplicity: Use only 'Action Required' and 'Waiting For' alongside Search/Archive - avoid 30 nested folders.",
    "5-Sentence Ceiling: Keep routine replies under 5 sentences with bolded asks or dates."
  ],
  "pitfalls": [
    "Using the Inbox as a to-do list by marking emails 'Unread' over and over.",
    "Checking email first thing in the morning before completing any high-value Deep Work.",
    "Creating overly complex folder hierarchies that take longer to file than to answer.",
    "Setting boundaries silently without communicating your response windows and urgent escalation path to your team."
  ],
  "checklist": [
    "Step-by-step Inbox Bankruptcy & Filter Setup guide.",
    "Daily 25-minute 4D Triage checklist.",
    "5 ready-to-use boundary and canned response templates.",
    "Notification & Async SLA configuration checklist."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
