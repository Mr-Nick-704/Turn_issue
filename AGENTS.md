# FirstResponse contributor guide

## Mission

FirstResponse helps open-source maintainers turn incomplete issue reports into safe, actionable next steps. Optimize for clarity, trust, and a fast path from report to reproducible work.

## Working agreements

- Keep the core analysis deterministic and explainable; never hide why a label or priority was selected.
- Do not send data to external services without an explicit user action and clear consent.
- Preserve user-entered issue text locally in the demo; never commit real credentials, tokens, or customer data.
- Every behavior change needs a test or a documented reason it is not testable.
- Prefer small, reviewable commits and accessible UI patterns.

## Commands

- `npm test` runs the built-in test suite.
- `npm run dev` starts the local demo at `http://localhost:3000`.

## Definition of done

A feature is complete when it works in the browser, has automated coverage for its important logic, includes user-facing copy, and updates the lifecycle evidence in `docs/evidence.md` when it changes a challenge stage.
