# HealthyMind — Frontend

A wellbeing survey web app: users answer 10 questions and get recommendations, plus reference info on vitamins and blood tests. Runs entirely in the browser. For reference only, not medical advice.

Built with React + TypeScript + Vite.

## Requirements

- Node.js 22.22.1 or newer (`node -v`)

## Getting started

```bash
cd frontend
npm ci
npm run dev
```

## `src/` structure

```
src/
├── assets/         # static files imported in code
│   ├── icons/      # icons (SVG)
│   └── images/     # images and illustrations
├── components/     # reusable components (Button, ProgressBar)
├── data/           # static data: questions, rules, reference content
├── hooks/          # custom React hooks (useSurvey, etc.)
├── pages/          # app pages (Home, Survey, Results...)
├── types/          # shared TypeScript types
└── utils/          # helper functions (e.g. calculating the survey result)
```

Component styles use CSS Modules (`*.module.css`), placed next to the component:

```
components/
└── Button/
    ├── Button.tsx
    └── Button.module.css
```

CSS class names are written in camelCase: `.primaryButton` → `styles.primaryButton`.

Global styles and CSS variables (colors, fonts) go in `src/index.css`.

## Git hooks

Hooks are installed automatically on `npm ci` / `npm install`.

- **pre-commit**: ESLint and Prettier on staged files. ESLint errors and warnings block the commit; formatting is fixed automatically.
- **pre-push**: `npm run build`. The push is blocked if there are type errors or the build fails.

If a hook blocks you:

- **Commit blocked**: fix the errors and warnings ESLint reported (to check the whole project: `npm run lint`) and commit again.
- **Push blocked**: run `npm run build`, fix the errors and push again.
- **Hooks don't run**: run `npm ci` in `frontend/`.
- **`npm ci` fails with EBADENGINE**: upgrade Node to 22.22.1 or newer.

## Branches

- Create branches from `main` and name them `frontend/<short-name>`, e.g. `frontend/survey-page`.
- Changes reach `main` only through pull requests.
- Every PR is reviewed by at least one other frontend developer.

## Conventions

- UI language is German.

- Install dependencies with `npm ci`. Use `npm install <package>` only when adding a new package.
- Import from `src/` using the alias: `@/components/Button/Button` instead of `../../components/Button/Button`.
