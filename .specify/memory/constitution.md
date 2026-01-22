<!--
Sync Impact Report
- Version change: 0.0.0 (template) → 1.0.0
- Modified principles: N/A (initial adoption)
- Added sections: Core Principles, Technical Constraints, Development Workflow & Quality Gates, Governance
- Removed sections: None
- Templates requiring updates:
  - .specify/templates/plan-template.md ✅ updated
  - .specify/templates/spec-template.md ✅ updated
  - .specify/templates/tasks-template.md ✅ updated
- Follow-up TODOs: TODO(RATIFICATION_DATE) original adoption date not found
-->
# Simple Task Manager Constitution

## Core Principles

### I. Browser-Only, Local-First
The app MUST be a single-page, browser-only experience with no backend, no
accounts, and no external services. All user data MUST remain on the device and
persist via LocalStorage. Rationale: privacy, simplicity, and offline use.

### II. Simplicity Over Frameworks
Use vanilla HTML/CSS/JavaScript with minimal dependencies. Any new dependency
MUST be justified by a clear, user-facing benefit that cannot be achieved with
standard web APIs. Rationale: keep the app lightweight and maintainable.

### III. State Consistency & Persistence
There MUST be a single source of truth for task state. Every mutation (add,
edit, delete, toggle status) MUST immediately update the UI and persist to
LocalStorage. Changes MUST be backward compatible with existing stored data.
Rationale: prevent data loss and ensure reliable behavior.

### IV. Accessible, Dark-First UX
Dark mode is the default and MUST maintain readable contrast. All interactive
elements MUST be keyboard accessible with semantic HTML and clear focus states.
Rationale: inclusive, comfortable use across environments.

### V. Responsive, Fast, and Predictable
The UI MUST remain responsive on desktop and tablet breakpoints, and core
interactions (add/edit/toggle/filter/search) MUST feel immediate with no
noticeable lag for typical task counts. Rationale: usability and perceived
quality.

## Technical Constraints

- The application MUST be a single-page web app using HTML/CSS/JS only.
- No backend services, authentication, or cloud sync are permitted.
- Task data MUST persist in LocalStorage and load on page open.
- Must support modern browsers from the last 3 years.
- Layout MUST be responsive for desktop (≥1024px) and tablet (≥768px).

## Development Workflow & Quality Gates

- Every change MUST be verified against the core flows: add, edit, delete,
  complete, filter, search, and persistence across reloads.
- UX changes MUST preserve accessibility (keyboard navigation, focus states,
  readable contrast).
- Data changes MUST include a safe migration path for existing LocalStorage.
- Documentation updates are required when user behavior changes (README or
  QUICKSTART).

## Governance

- The constitution supersedes all other project practices.
- Amendments require a documented rationale and an explicit version bump.
- Versioning follows semantic versioning:
  - MAJOR for removals or incompatible principle changes.
  - MINOR for new principles or materially expanded requirements.
  - PATCH for clarifications or editorial fixes.
- Each change MUST include a compliance check against this constitution in
	reviews or release notes.
- Runtime guidance lives in README.md and QUICKSTART.md.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): original adoption date not found | **Last Amended**: 2026-01-21
