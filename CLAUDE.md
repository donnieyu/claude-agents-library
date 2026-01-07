# Project Context: claude-agents-library

## Overview

This repository hosts a library of AI agents (e.g., `git-commit-helper`) designed to automate development workflows and tasks.

## User Persona & Preferences

- **Role**: Web Developer
- **Primary Stack**: TypeScript, Tailwind CSS

## Coding Guidelines

### TypeScript

- **Strict Typing**: Avoid `any`. Define interfaces for data structures, especially for JSON configurations like `version.json`.
- **Modern Patterns**: Use modern ES features (async/await, optional chaining, nullish coalescing).
- **Error Handling**: Implement robust error handling, particularly for file I/O and shell command executions used by agents.

### Tailwind CSS (For Web/UI Components)

- **Utility-First**: Use Tailwind utility classes directly in markup.
- **Responsiveness**: Ensure designs are mobile-responsive using standard breakpoints.
- **Maintainability**: Extract repeating patterns into components rather than using `@apply` in CSS files, unless necessary.

## Architecture & Directory Structure

### File System Layout

Adopt a monorepo-like structure to separate concerns between individual agents, shared utilities, and the web frontend.

```text
.
├── agents/                 # Individual agent packages
│   └── [agent-name]/       # e.g., git-commit-helper
│       ├── src/            # TypeScript source code
│       ├── templates/      # Configuration or prompt templates
│       ├── tests/          # Unit tests
│       ├── version.json    # Agent metadata & permissions
│       └── package.json    # Agent-specific dependencies
├── web/                    # Next.js Frontend Application (App Router)
│   ├── app/                # Pages, Layouts, and API Routes
│   │   ├── (marketing)/    # Route groups for organization
│   │   ├── api/            # Backend API endpoints
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Landing page
│   ├── components/         # React Components
│   │   ├── ui/             # Atomic UI elements (Button, Input)
│   │   └── features/       # Complex feature-based components
│   ├── hooks/              # Custom React Hooks
│   ├── lib/                # Utilities and Stores
│   ├── types/              # Frontend-specific TypeScript definitions
│   └── public/             # Static assets
├── shared/                 # Shared libraries
│   ├── types/              # Shared TypeScript interfaces
│   └── utils/              # Common utilities (logger, shell-exec)
├── scripts/                # Build and installation scripts
└── docs/                   # Project documentation
```

### Naming Conventions

- **Directories & Files**: `kebab-case` (e.g., `git-commit-helper`, `parse-diff.ts`).
- **Classes & Types**: `PascalCase` (e.g., `CommitParser`, `AgentConfig`).
- **Variables & Functions**: `camelCase`.

### Agent Configuration

- **Manifest**: Each agent requires a `version.json` defining metadata.
- **Permissions**: Explicitly define required permissions (e.g., `Bash(git diff:*)`) in `version.json`.

## Development Standards

### Git Conventions

- Follow **Conventional Commits** (e.g., `feat:`, `fix:`, `chore:`) to align with the `git-commit-helper` agent's purpose.

### Documentation

- Update `README.md` when adding new features or agents.
- Ensure code is self-documenting, with comments explaining "why" rather than "what" for complex logic.

### Testing

- Write unit tests for agent logic where applicable.
- Ensure shell commands are mocked in tests to prevent side effects.
