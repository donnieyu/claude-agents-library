# Claude Agents Library

A curated collection of reusable, portable agents for [Claude Code](https://claude.com/claude-code) that help automate and enhance your development workflow.

**Status:** 🚧 Early Development (MVP Phase)

---

## What Are Claude Code Agents?

Claude Code agents are specialized AI assistants that extend Claude Code's capabilities with domain-specific knowledge and automated workflows. Think of them as plugins that understand your project context and help with repetitive tasks.

---

## Available Agents

### 🎯 git-commit-helper

Generate conventional commit messages by analyzing your staged git changes and project context.

**Features:**
- Analyzes git diff to understand changes
- Follows [Conventional Commits](https://www.conventionalcommits.org/) format
- Supports multiple project types (Next.js, Python, Rust, Generic)
- Optionally reads PROGRESS.md for stage-aware commits
- Fully customizable per-project

**Status:** ✅ MVP Ready

[View Documentation →](agents/git-commit-helper/README.md)

---

## Quick Start

### Installation

1. **Clone this repository:**
   ```bash
   git clone https://github.com/donnieyu/claude-agents-library.git
   cd claude-agents-library
   ```

2. **Install an agent:**
   ```bash
   ./install.sh git-commit-helper
   ```

3. **Use it in your project:**
   ```bash
   cd /path/to/your-project
   git add <files>
   /commit
   ```

### First-Time Setup (Optional)

Configure the agent for your specific project:

```bash
cd /path/to/your-project
/commit-setup
```

This creates a `.claude/commit-config.json` file with project-specific settings.

---

## How It Works

### Installation Process

The `install.sh` script copies agent files to your Claude Code directory:

```
~/.claude/
├── commands/
│   ├── commit.md          # Slash commands
│   └── commit-setup.md
└── templates/
    ├── project-types/     # Project templates
    ├── conventions/       # Commit conventions
    └── config-template.json
```

### Usage Workflow

1. **Make changes** to your project
2. **Stage files** with `git add`
3. **Run `/commit`** in Claude Code
4. **Review** the suggested commit message
5. **Accept or revise** the suggestion

---

## Project Types Supported

| Type | Detection | Scopes |
|------|-----------|--------|
| **Next.js** | `package.json` with Next.js | api, ui, pages, lib, types, config |
| **Python** | `requirements.txt` or `pyproject.toml` | api, models, utils, tests, config |
| **Rust** | `Cargo.toml` | lib, bin, tests, docs, config |
| **Generic** | Fallback | docs, config, deps |

---

## Agent Structure

Each agent follows a standardized structure:

```
agents/
└── agent-name/
    ├── README.md              # Agent documentation
    ├── version.json           # Metadata and versioning
    ├── commands/              # Slash commands
    ├── templates/             # Configuration templates
    └── examples/              # Real-world examples
```

---

## Configuration

### Global Configuration

Agents install to `~/.claude/` with global templates and conventions.

### Per-Project Configuration

Customize agents for specific projects using `.claude/commit-config.json`:

```json
{
  "projectType": "nextjs",
  "useGlobalConventions": true,
  "progressFile": "PROGRESS.md",
  "customScopes": {
    "api": "src/app/api/*",
    "ui": "src/components/*"
  },
  "commitMessageFormat": {
    "maxLength": 50,
    "requireScope": false
  }
}
```

---

## Examples

### Basic Usage

```bash
# Stage your changes
git add src/components/Button.tsx

# Run the agent
/commit

# Output:
# 📝 Suggested commit message:
# ┌─────────────────────────────────────────────┐
# │ feat(ui): create button component          │
# └─────────────────────────────────────────────┘
```

### With PROGRESS.md Context

If your project has a `PROGRESS.md` file, the agent reads it for context:

```bash
# PROGRESS.md shows: Stage 3 - Implementing SM-2 Algorithm
git add src/lib/sm2/algorithm.ts
/commit

# Output:
# feat(sm2): implement spaced repetition algorithm
#
# Rationale: Aligns with Stage 3 Task 3.1 in PROGRESS.md
```

---

## Documentation

- [Getting Started Guide](docs/getting-started.md) *(coming soon)*
- [Agent Specification](docs/agent-specification.md) *(coming soon)*
- [Creating Custom Agents](docs/creating-agents.md) *(coming soon)*
- [FAQ](docs/faq.md) *(coming soon)*

---

## Contributing

We welcome contributions! Whether you want to:
- Add a new agent
- Improve existing agents
- Add project type templates
- Fix bugs or improve documentation

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines. *(coming soon)*

---

## Roadmap

### Current Focus (MVP)
- [x] Repository structure
- [x] git-commit-helper agent
- [ ] Installation system
- [ ] Basic documentation
- [ ] Testing and validation

### Future Agents
- **pr-helper**: Generate pull request descriptions
- **code-reviewer**: Automated code review suggestions
- **test-generator**: Generate unit tests from code
- **doc-writer**: Generate documentation from code

### Future Features
- Agent marketplace/discovery
- Version management
- Dependency handling
- Community templates

---

## Requirements

- [Claude Code](https://claude.com/claude-code) installed
- Git (for git-commit-helper)
- Bash shell (for installation)

---

## License

MIT License - see [LICENSE](LICENSE) for details.

---

## Acknowledgments

- Inspired by the need for consistent commit messages across projects
- Built with love for the Claude Code community
- Special thanks to early testers and contributors

---

## Support

- **Issues:** [GitHub Issues](https://github.com/donnieyu/claude-agents-library/issues)
- **Discussions:** [GitHub Discussions](https://github.com/donnieyu/claude-agents-library/discussions)
- **Documentation:** [docs/](docs/)

---

## Project Status

**Current Version:** 0.1.0-alpha
**Status:** Early Development (MVP)
**Last Updated:** 2026-01-06

See [PROGRESS.md](PROGRESS.md) for detailed implementation progress.

---

Made with ❤️ by [donnieyu](https://github.com/donnieyu)
