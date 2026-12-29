# FirstResponse

FirstResponse is a maintainer cockpit that transforms a messy GitHub issue into an explainable triage brief: priority, labels, missing reproduction details, a maintainer reply, and a test plan.

## Run locally

Requires Node.js 18+.

```bash
npm test
npm run dev
```

Open http://localhost:3000.

## Deploy to Netlify

This is a static frontend deployment. In Netlify, import this repository and use the included `netlify.toml`; the publish directory is already set to `public`.

## Current MVP

- Example issue queue with priority and label signals
- Explainable local triage analysis
- Editable issue intake
- Reproduction checklist and suggested maintainer response
- Copyable Markdown triage brief
- Local-only persistence for the current issue

The MVP intentionally uses deterministic local analysis. GitHub OAuth, repository webhooks, and optional model-assisted analysis are planned integrations, not hidden dependencies.

## Project lifecycle

See [`docs/evidence.md`](docs/evidence.md) for the Understand, Plan, Build, Test, Review, Document, Ship, and Automate evidence pack.
