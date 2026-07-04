# Contributing to [Library Name]

Thank you for your interest in contributing to [Library Name]! This is a small UI component library, and we welcome contributions from the community.

Following these guidelines helps us manage contributions efficiently and respectfully. We appreciate your time and effort.

## Code of Conduct

This project and everyone participating in it is governed by the [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code. Please report unacceptable behavior to the project maintainers.

## How Can I Contribute?

There are many ways to contribute:

- Reporting bugs
- Suggesting new features or enhancements
- Improving documentation
- Writing or improving code (components, tests, examples)
- Reviewing pull requests
- Helping with issues and discussions

## Development Setup

### Prerequisites

- Node.js (LTS recommended, check `.nvmrc` or `package.json` engines if present)
- pnpm (preferred) or npm / yarn

### Getting Started

1. Fork the repository on GitHub.
2. Clone your fork locally:
   ```bash
   git clone https://github.com/<your-username>/<repo-name>.git
   cd <repo-name>
   ```
3. Install dependencies:
   ```bash
   pnpm install
   # or: npm install
   ```
4. Start the development environment (e.g. Storybook for component preview):
   ```bash
   pnpm dev
   # or pnpm storybook
   ```
5. Run tests:
   ```bash
   pnpm test
   ```
6. Build the library:
   ```bash
   pnpm build
   ```
7. Lint / format code:
   ```bash
   pnpm lint
   pnpm format   # if available
   ```

Check `package.json` scripts for the exact available commands.

**Core scripts (recommended for CI parity):**

- `pnpm lint` — ESLint
- `pnpm typecheck` — TypeScript
- `pnpm test` — Vitest (add coverage with `--coverage`)
- `pnpm build` — Production build (tsup)
- `pnpm dev` — Storybook
- `pnpm changeset` — Create a changeset for the next release

See `package.json` and [docs/RELEASE.md](docs/RELEASE.md) for the full release workflow.

## Pull Request Process

1. Create a new branch from `main` (or `master`) for your changes:
   ```bash
   git checkout -b feat/my-new-component
   # or fix/..., docs/..., etc.
   ```
2. Make your changes. For UI components:
   - Ensure components are accessible (ARIA, keyboard navigation, etc.).
   - Add or update tests.
   - Update or add documentation / stories if applicable.
   - Follow the existing code style and TypeScript conventions.
3. Commit your changes using clear, conventional commit messages (recommended):
   - `feat: add new Button variant`
   - `fix: correct focus handling in Modal`
   - `docs: update installation instructions`
   See [Conventional Commits](https://www.conventionalcommits.org/) for guidance.
4. Push to your fork and open a Pull Request against the `main` branch of the upstream repo.
5. Ensure the PR description clearly describes the changes and links to any related issues.
6. CI checks (lint, tests, build) must pass.
7. Request review from maintainers. Address feedback promptly.

### For Small / Trivial Changes

Obvious fixes (typos, simple docs, minor non-functional changes) can often be submitted directly as a small PR without a prior issue.

### Larger Changes

For new features, significant refactors, or breaking changes, please open an issue first to discuss the approach before investing time in implementation. This helps align on scope and design.

## Code Style and Standards

- Follow the project's ESLint, Prettier, and TypeScript configuration (run `pnpm lint` / `pnpm format` before committing).
- Use functional components with TypeScript.
- Prioritize accessibility (a11y) and good UX defaults.
- Keep components focused and composable.
- Write meaningful tests. Prefer unit/integration tests for logic and behavior.
- Avoid unnecessary dependencies.
- Document props and usage clearly (JSDoc or in Storybook/MDX).

We use automated formatting and linting in CI. Inconsistent code may be requested to be fixed before merge.

## Reporting Bugs

- Use the [bug report issue template](.github/ISSUE_TEMPLATE/bug_report.md).
- Search existing issues first to avoid duplicates.
- Provide a minimal, reproducible example (CodeSandbox, StackBlitz, or GitHub repo link is ideal).
- Include environment details (browser, OS, library version, framework version).
- For security vulnerabilities, **do not** use public issues. See [SECURITY.md](SECURITY.md).

## Suggesting Features or Enhancements

- Use the [feature request issue template](.github/ISSUE_TEMPLATE/feature_request.md).
- Clearly describe the problem the feature solves.
- Provide examples of desired API/usage if possible.
- Consider backward compatibility for a small library.

## Questions?

- Use GitHub Discussions (if enabled) or open a new issue with the "question" label.
- For quick questions, check existing docs and README first.

We aim to review contributions in a timely manner. Thank you for helping make [Library Name] better!

## License

By contributing, you agree that your contributions will be licensed under the same license as the project (MIT).
