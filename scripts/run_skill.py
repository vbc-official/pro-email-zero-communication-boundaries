#!/usr/bin/env python3
"""Python runner and input validator for pro-email-zero-communication-boundaries."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
