# Achieving Inbox Zero and Setting Healthy Async Response Boundaries (Đạt trạng thái Inbox Zero và thiết lập ranh giới phản hồi Async)

> **Category / Danh mục:** Career, Productivity & Creator | **Repository:** `vbc-official/pro-email-zero-communication-boundaries` | **License:** MIT

- **EN:** Implements a sustainable Inbox Zero triage workflow, automated filtering rules, canned response templates, and clear asynchronous communication boundaries.
- **VI:** **Đạt trạng thái Inbox Zero và thiết lập ranh giới phản hồi Async** - Triển khai quy trình phân loại email Inbox Zero bền vững, quy tắc lọc tự động, mẫu phản hồi nhanh và ranh giới giao tiếp bất đồng bộ lành mạnh.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Achieving Inbox Zero and Setting Healthy Async Response Boundaries** (**Đạt trạng thái Inbox Zero và thiết lập ranh giới phản hồi Async**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Facing hundreds or thousands of unread emails and feeling constantly reactive to incoming messages.
- Setting up clear response-time expectations (SLAs) across email, Slack, and Teams without appearing unresponsive.
- Reducing daily inbox checking from 30+ times a day to 2-3 intentional batch windows.
- Writing polite boundary-setting templates for out-of-hours, urgent vs. non-urgent, and cold outreach.

**Sample Prompts (EN / VI):**
- *"Use `pro-email-zero-communication-boundaries` to execute Achieving Inbox Zero and Setting Healthy Async Response Boundaries for my current project."*
- *"Áp dụng skill `pro-email-zero-communication-boundaries` (Đạt trạng thái Inbox Zero và thiết lập ranh giới phản hồi Async) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Achieving Inbox Zero and Setting Healthy Async Response Boundaries."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Inbox Is a Processing Queue, Not Storage: Once an email is read, it must be archived, delegated, deferred, or deleted.
- Touch It Once (OHIO): Handle each opened message immediately via Delete, Delegate, Respond (<2 min), or Defer.
- Async Default, Sync Escalation: Teach colleagues that email/chat is async; true emergencies use a defined escalation path.
- Visibility Creates Trust: Clear out-of-office, status indicators, and stated SLAs reduce anxiety on both sides.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Inbox Volume & Tools** | Email/chat platforms (Gmail, Outlook, Slack, Teams) and current unread/inbox count. |
| **Role & Stakeholder Expectations** | Whether role involves customer support, leadership, engineering, or client-facing sales. |
| **Current Pain Points** | Main sources of clutter (newsletters, automated alerts, CC threads, after-hours pings). |
| **Desired Response Windows** | Target check-in times and acceptable response SLAs (e.g., 24 hours for email, 4 hours for Slack). |

**Sample JSON Payload (`input.json`):**
```json
{
  "Inbox Volume & Tools": "<Email/chat platforms (Gmail, Outlook, Slack, Tea>",
  "Role & Stakeholder Expectations": "<Whether role involves customer support, leadersh>",
  "Current Pain Points": "<Main sources of clutter (newsletters, automated >",
  "Desired Response Windows": "<Target check-in times and acceptable response SL>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Execute a Clean Inbox Bankruptcy Reset
  - Archive all messages older than 14-30 days into an 'Archive' folder (searchable, not deleted) to reach zero immediately.
  - Triage only the remaining recent 14 days using rapid 4D sorting.

### Step 2: Configure Automated Filters & Unsubscribe Rules
  - Create filters to auto-skip the inbox for notifications, receipts, CI/CD alerts, and newsletters (route to dedicated labels).
  - Unsubscribe ruthlessly from any newsletter unopened in the last 30 days.

### Step 3: Install the 4D Batch Processing Routine
  - Schedule 2-3 fixed 25-minute inbox windows daily and disable desktop/mobile badge notifications outside those windows.
  - Process top-to-bottom using 4D: Delete/Archive, Do (<2 min reply), Delegate (forward + Waiting folder), Defer (move to 'Action Required' folder/task).

### Step 4: Build Canned Templates & Async Boundaries
  - Create 4-5 reusable snippets for common replies (scheduling, polite declines, status updates, clarifying questions).
  - Draft an email signature/Slack bio note stating async hours and emergency phone/escalation protocol.

### Step 5: Run Weekly Inbox & Boundary Hygiene
  - Review 'Waiting For' threads every Friday to nudge stalled items or close resolved loops.
  - Unsubscribe from 3-5 newly accumulated low-value senders each week to prevent inbox creep.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- 4D Rule: Every opened email ends in Delete/Archive, Do (<2 min), Delegate, or Defer (never left sitting in Inbox).
- 2-Folder Simplicity: Use only 'Action Required' and 'Waiting For' alongside Search/Archive - avoid 30 nested folders.
- 5-Sentence Ceiling: Keep routine replies under 5 sentences with bolded asks or dates.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Using the Inbox as a to-do list by marking emails 'Unread' over and over.
- [!] Checking email first thing in the morning before completing any high-value Deep Work.
- [!] Creating overly complex folder hierarchies that take longer to file than to answer.
- [!] Setting boundaries silently without communicating your response windows and urgent escalation path to your team.

### Verification Checklist
- [ ] Step-by-step Inbox Bankruptcy & Filter Setup guide.
- [ ] Daily 25-minute 4D Triage checklist.
- [ ] 5 ready-to-use boundary and canned response templates.
- [ ] Notification & Async SLA configuration checklist.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/pro-email-zero-communication-boundaries.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\pro-email-zero-communication-boundaries` (Windows) or `~/.gemini/config/plugins/pro-email-zero-communication-boundaries` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/pro-email-zero-communication-boundaries/` into `.agents/skills/pro-email-zero-communication-boundaries` or `.claude/skills/pro-email-zero-communication-boundaries`.

### Repository Layout / Cấu trúc tệp
```text
pro-email-zero-communication-boundaries/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/pro-email-zero-communication-boundaries/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
