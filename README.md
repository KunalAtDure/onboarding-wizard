# Onboarding wizard

A three-step registration wizard: a React 19 + TypeScript app, built by the TaskForge software factory from
GitHub issues and reviewed by a human.

- **App:** `app/` (Vite). `cd app && npm ci && npm run dev`
- **Deploy:** every merge to `main` publishes to GitHub Pages (`.github/workflows/deploy.yml`).
- **Checks:** every pull request runs `scope-guard`, `app-checks` (lint, type check, unit tests, audit) and, for
  factory pull requests, the human-written acceptance tests named in the issue (`acceptance`).
- **Guardrails:** factory pull requests (`factory/*` branches) may change only `app/`, never the paths in
  `.github/factory-protected-paths.txt`. `main` requires the checks and one human approval.
