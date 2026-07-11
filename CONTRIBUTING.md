# Contributing to Broadcast Wordle

Thanks for helping out! This guide covers setup, workflow and standards.

## Prerequisites

- Node.js **20+** and npm.

## Setup

```bash
git clone <repo-url>
cd broadcast-wordle
npm install        # also installs Husky git hooks via the prepare script
npm run dev
```

## Workflow

1. Branch from `develop` using a descriptive prefix:
   `feat/six-letter-mode`, `fix/streak-off-by-one`, `docs/testing-guide`.
2. Make your change with tests and docs.
3. Run the gate locally: `npm run validate` (typecheck + lint + test).
4. Open a PR into `develop`. CI must be green to merge.

Releases: `develop` → `main` via a release PR; tags follow SemVer.

## Commit convention

We use [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(optional scope): <description>

feat(dictionary): add ST 2110 category
fix(engine): correct duplicate-letter scoring
docs(readme): document add-a-word flow
test(stats): cover streak reset on skipped day
chore(ci): add bundle-size check
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`,
`ci`, `chore`, `revert`. Commitlint enforces this on commit.

## Coding standards

- **TypeScript strict** — no `any`, no non-null assertions without cause. Prefer
  `readonly` and precise types.
- **Keep the domain pure** — no React/DOM/storage in `src/domain`. Rules go
  there and get unit tests.
- **Test what matters** — new domain/logic needs tests (see
  [docs/TESTING.md](docs/TESTING.md)).
- **Accessibility is not optional** — keyboard operable, labelled, sufficient
  contrast. `jsx-a11y` lint rules are errors.
- **Comment the _why_**, not the _what_. Explain non-obvious decisions.
- Prettier + ESLint are the source of truth for formatting; `lint-staged` runs
  them on staged files pre-commit.

## Adding words or categories

See the "Adding words" section of the [README](README.md#adding-words). The
data-integrity test enforces the five-letter, letters-only, has-a-clue format.

## Reporting bugs / requesting features

Use the GitHub issue templates. For security issues, follow
[SECURITY.md](SECURITY.md) — do not open a public issue.
