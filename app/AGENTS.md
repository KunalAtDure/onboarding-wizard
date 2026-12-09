# Onboarding wizard: instructions for coding agents

A small React 19 + TypeScript (strict) app built with Vite: a multi-step registration wizard.
Tests use Vitest and Testing Library.

## Structure

- `src/App.tsx`: page composition. `App` renders the wizard.
- `src/types.ts`: the form data model.
- `src/lib/`: pure logic (field definitions, validation, step rules), with unit tests beside it (`*.test.ts`).
- `src/components/`: one function component per file, named exports (`export function Stepper`).
- `src/App.css`: all styles, plain CSS with BEM-like class names. No CSS frameworks.

## Conventions the tests rely on

- Every field has a visible `<label>` whose text is the field's name (for example "Work email").
- Buttons are named exactly "Back", "Next" and "Submit".
- The stepper is a `<nav>` labelled "Progress" around an ordered list; the current step's item has
  `aria-current="step"`.
- A field with an error has `aria-invalid="true"` and `aria-describedby` pointing at the element that shows the
  error message text.
- Form state lives in `App` (useState); moving between steps keeps what the user typed.

## Other conventions

- Accessible markup first; tests query by role, label and accessible name.
- Keep components small; no new dependencies (no form or validation libraries).
- Text shown to users is plain English, sentence case.

## Commands

- `npm test`: unit tests in `src/`
- `npx vitest run acceptance/<file>`: human-written acceptance tests
- `npm run typecheck`, `npm run lint`

## Boundaries (read-only for agents)

`acceptance/`, `package.json`, `package-lock.json`, `tsconfig.json`, `vite.config.ts`, `eslint.config.js`, `AGENTS.md`.
