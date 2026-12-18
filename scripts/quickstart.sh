#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="487"
SKILL_SLUG="pro-email-zero-communication-boundaries"
REPO_URL="https://github.com/vbc-official/pro-email-zero-communication-boundaries.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Inbox Volume & Tools" "Email/chat platforms (Gmail, Outlook, Slack, Teams) and current unread/inbox count."
  printf '  - %s: %s\n' "Role & Stakeholder Expectations" "Whether role involves customer support, leadership, engineering, or client-facing sales."
  printf '  - %s: %s\n' "Current Pain Points" "Main sources of clutter (newsletters, automated alerts, CC threads, after-hours pings)."
  printf '  - %s: %s\n' "Desired Response Windows" "Target check-in times and acceptable response SLAs (e.g., 24 hours for email, 4 hours for Slack)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Step-by-step Inbox Bankruptcy & Filter Setup guide."
  printf '%s\n' "2. [ ] Daily 25-minute 4D Triage checklist."
  printf '%s\n' "3. [ ] 5 ready-to-use boundary and canned response templates."
  printf '%s\n' "4. [ ] Notification & Async SLA configuration checklist."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
