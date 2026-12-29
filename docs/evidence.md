# Codex evidence pack

## Project

FirstResponse — an explainable triage cockpit for open-source maintainers.

## Understand

Problem hypothesis: maintainers lose time extracting reproduction steps, urgency, and next actions from incomplete issue reports. The first release focuses on the smallest useful outcome: a clear triage brief generated from one issue.

Validation plan: test the demo with at least three maintainers and record whether the brief saves time, whether the explanations are trusted, and which GitHub actions they would authorize.

## Plan

Milestone 1 is a local, dependency-light vertical slice. It must be runnable offline, safe with untrusted issue text, accessible, and covered by tests. Integrations are intentionally deferred until the interaction is validated.

## Build

Implemented: issue queue, issue intake, explainable priority/label analysis, missing-information checklist, response draft, Markdown export, and local persistence.

## Test

Automated tests cover priority selection, label inference, missing-detail detection, and Markdown escaping. Browser smoke testing is the next milestone.

## Review

Review checklist: no secrets, no external network calls, no unsafe HTML injection, keyboard-accessible controls, visible rationale for decisions.

## Document

Setup and scope are in `README.md`; contributor behavior is in `AGENTS.md`; product decisions live here.

## Ship

Release target: public GitHub repository plus a hosted demo. This local release is the first runnable artifact.

## Automate

Planned: CI test workflow, scheduled weekly digest, GitHub webhook intake, and optional `@codex review` workflow.

## Models and capabilities used

This first slice uses deterministic rules so behavior is inspectable and testable. The planned model-assisted mode will be opt-in, show its prompt/output provenance, and retain a deterministic fallback. Codex is being used for repository scaffolding, implementation, testing, review preparation, and lifecycle documentation.
