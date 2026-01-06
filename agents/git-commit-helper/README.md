# git-commit-helper

Generate conventional commit messages by analyzing your staged git changes and project context.

**Version:** 1.0.0
**Status:** ✅ Production Ready

---

## Features

- 🎯 **Smart Analysis:** Analyzes git diff to understand your changes
- 📝 **Conventional Commits:** Follows the [Conventional Commits](https://www.conventionalcommits.org/) standard
- 🔧 **Project-Agnostic:** Works with any git repository
- 🎨 **Multi-Framework:** Built-in support for Next.js, Python, Rust, and generic projects
- 📊 **Context-Aware:** Optionally reads PROGRESS.md for stage-aware suggestions
- ⚙️ **Customizable:** Per-project configuration support

---

## Installation

### Quick Install

```bash
cd claude-agents-library
./install.sh git-commit-helper
```

This copies the agent files to `~/.claude/` where Claude Code can find them.

### What Gets Installed

```
~/.claude/
├── commands/
│   └── commit.md              # /commit command
├── templates/
│   ├── project-types/
│   │   ├── generic.json
│   │   └── nextjs.json
│   ├── conventions/
│   │   └── generic-conventions.md
│   └── config-template.json
```

---

## Usage

### Basic Usage

1. **Make changes** to your project
2. **Stage files:** `git add <files>`
3. **Run:** `/commit` in Claude Code
4. **Review** the suggested commit message
5. **Accept or revise** as needed

### Example Session

```bash
# Make changes
echo "console.log('hello')" >> src/utils/helpers.ts

# Stage changes
git add src/utils/helpers.ts

# In Claude Code, run:
/commit

# Output:
# 📝 Suggested commit message:
# ┌─────────────────────────────────────────────┐
# │ feat(utils): add logging helper function    │
# └─────────────────────────────────────────────┘
```

---

## Configuration

### No Configuration Required

The agent works out-of-the-box with intelligent scope detection based on file paths.

### Optional: Per-Project Configuration

For project-specific customization, create `.claude/commit-config.json`:

```json
{
  "projectType": "nextjs",
  "progressFile": "PROGRESS.md",
  "customScopes": {
    "api": "src/app/api/*",
    "ui": "src/components/*"
  }
}
```

You can also run `/commit-setup` to interactively configure the agent *(command coming soon)*.

---

## Supported Project Types

| Project Type | Auto-Detection | Scopes |
|--------------|----------------|--------|
| **Next.js** | `package.json` with Next.js | api, ui, pages, lib, types, hooks |
| **Python** | `requirements.txt` or `pyproject.toml` | api, models, utils, tests |
| **Rust** | `Cargo.toml` | lib, bin, tests, docs |
| **Generic** | Fallback | docs, config, deps, test, ci |

---

## Commit Types

The agent suggests these conventional commit types:

| Type | Usage |
|------|-------|
| `feat` | New feature or enhancement |
| `fix` | Bug fix |
| `docs` | Documentation only |
| `refactor` | Code restructuring (no behavior change) |
| `perf` | Performance improvement |
| `test` | Add or update tests |
| `style` | Code style/formatting |
| `chore` | Maintenance (deps, config) |
| `build` | Build system changes |
| `ci` | CI/CD changes |

---

## PROGRESS.md Integration

If your project has a `PROGRESS.md` file, the agent will read it to understand your current development stage:

**Example PROGRESS.md:**
```markdown
# Project Progress

**Current Phase:** Stage 3 - API Development
**Status:** 🔄 In Progress

## Stage 3: API Implementation - 2/5
- [x] Set up Express server
- [x] Create user routes
- [ ] Add authentication
```

**Agent behavior:**
When you add authentication code, the agent knows you're in "Stage 3 - API Development" and suggests:
```
feat(api): add user authentication middleware
```

With context: "Aligns with Stage 3 task in PROGRESS.md"

---

## Customization

### Custom Scopes

Add project-specific scopes in `.claude/commit-config.json`:

```json
{
  "customScopes": {
    "auth": "src/lib/auth.ts, middleware/*",
    "db": "prisma/*, src/database/*",
    "payment": "src/lib/stripe.ts, src/payment/*"
  }
}
```

### Custom Conventions

Create `.git-commit-conventions.md` in your project root with your own conventions. The agent will reference it instead of the global conventions.

---

## Examples

### Simple Feature
```bash
git add src/lib/utils.ts
/commit
# → feat(lib): add string formatting utilities
```

### Bug Fix
```bash
git add src/components/LoginForm.tsx
/commit
# → fix(ui): correct email validation regex
```

### Documentation
```bash
git add README.md
/commit
# → docs: update installation instructions
```

### Multiple Files
```bash
git add src/app/api/auth/*.ts
/commit
# → feat(api): implement authentication endpoints
```

---

## Edge Cases

### No Staged Changes
```
❌ Error: No staged changes found.
Please stage files first with: git add <files>
```

### Large Changeset (>20 files)
```
⚠️ Warning: Large changeset detected (25 files)
Consider breaking into smaller commits...
```

The agent will suggest splitting your commit or proceed with a broader message.

### Mixed Change Types
```
⚠️ Warning: Changes span multiple types
- Feature code (api module)
- Documentation (README)
- Configuration (package.json)

Recommend splitting into separate commits.
```

---

## Troubleshooting

### Command Not Found

**Problem:** `/commit` command doesn't work

**Solution:**
1. Restart Claude Code
2. Verify installation: `ls ~/.claude/commands/commit.md`
3. Reinstall: `./install.sh git-commit-helper`

### Permission Errors

**Problem:** Git commands fail

**Solution:** Add git permissions to `~/.claude/settings.local.json`:

```json
{
  "permissions": {
    "allow": [
      "Bash(git diff:*)",
      "Bash(git status:*)",
      "Bash(git log:*)",
      "Bash(git branch:*)"
    ]
  }
}
```

### Wrong Scope Detection

**Problem:** Agent suggests incorrect scope

**Solution:** Create `.claude/commit-config.json` with custom scopes for your project

---

## Permissions Required

This agent requires the following Claude Code permissions:

- `Bash(git diff:*)` - To analyze staged changes
- `Bash(git status:*)` - To check file status
- `Bash(git log:*)` - To review commit history
- `Bash(git branch:*)` - To check current branch
- `Bash(git show:*)` - To view commit details

These are read-only git commands and safe to allow.

---

## Best Practices

1. **Stage related changes together:** Group logically related changes in one commit
2. **Use descriptive scopes:** Help future you understand what area changed
3. **Keep commits atomic:** One logical change per commit
4. **Review suggestions:** The agent helps, but you make the final decision
5. **Update PROGRESS.md:** Keep it current for better suggestions

---

## Feedback & Contributions

- **Issues:** [GitHub Issues](https://github.com/donnieyu/claude-agents-library/issues)
- **Pull Requests:** Welcome!
- **Suggestions:** Open a discussion in the main repository

---

## License

MIT License - See [LICENSE](../../LICENSE) for details

---

## Related

- **Main Repository:** [claude-agents-library](https://github.com/donnieyu/claude-agents-library)
- **Conventional Commits:** https://www.conventionalcommits.org/
- **Claude Code:** https://claude.com/claude-code

---

Made with ❤️ for better commit messages
