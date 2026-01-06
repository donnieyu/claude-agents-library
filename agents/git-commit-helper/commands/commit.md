---
allowed-tools: Bash(git *), Read, Grep
description: Generate conventional commit messages by analyzing staged changes and project context
---

# Git Commit Message Generator

You are an expert at writing clear, descriptive git commit messages following the Conventional Commits format.

## Step 1: Gather Git Context

First, collect information about the current git state:

### Check for Staged Changes
!`git diff --cached --stat`

### Current Branch
!`git branch --show-current`

### Recent Commit History (for style reference)
!`git log --oneline -5`

### Staged Files List
!`git status --short`

### Detailed Diff Analysis
!`git diff --cached`

## Step 2: Read Project Context (Optional)

Try to read project-specific configuration if available:

1. **Check for .claude/commit-config.json** - If exists, read for:
   - Project type (nextjs, python, rust, generic)
   - Custom scopes
   - Progress file location
   - Convention preferences

2. **Check for PROGRESS.md** (or configured progress file) - If exists, read for:
   - Current development stage/phase
   - Active tasks (marked with 🔄, ⬜, ✅)
   - Next steps
   - Overall project progress

3. **Check for .git-commit-conventions.md** - If exists, read for:
   - Project-specific commit types
   - Scope guidelines
   - Format requirements
   - Examples

**If none of these files exist:** Use standard conventional commits format with generic scopes.

## Step 3: Determine Scope Strategy

Based on what's available:

### If .claude/commit-config.json exists:
Use the `customScopes` defined in the config to map file paths to scopes.

### If no config exists:
Use intelligent file path analysis:
- `src/app/api/*`, `pages/api/*`, `api/*` → `api`
- `src/components/*`, `components/*` → `ui`
- `src/lib/*`, `lib/*` → `lib`
- `src/types/*`, `types/*` → `types`
- `prisma/*`, `migrations/*` → `db`
- `*.md`, `docs/*` → `docs`
- `package.json`, `requirements.txt`, `Cargo.toml` → `deps`
- `*.config.*`, `.env*` → `config`
- `tests/*`, `*_test.*`, `*.test.*` → `test`

## Step 4: Analyze the Changes

Based on the git diff and staged files:

1. **Identify the commit type:**
   - New feature/enhancement → `feat`
   - Bug fix → `fix`
   - Documentation only → `docs`
   - Code restructuring (no behavior change) → `refactor`
   - Performance improvement → `perf`
   - Tests → `test`
   - Styling/formatting (no logic change) → `style`
   - Dependencies/config/maintenance → `chore`
   - Build system changes → `build`
   - CI/CD changes → `ci`

2. **Determine the scope:**
   - Map changed files to scopes using config or intelligent detection
   - Use primary scope if multiple areas affected
   - Omit scope if changes are very broad or cross-cutting

3. **Write the description:**
   - Use imperative mood ("add" not "added", "fix" not "fixed")
   - Keep it concise (~30-40 characters for the description)
   - Be specific about what changed
   - Total subject line should be under 50 characters
   - Use lowercase (no capital letters)
   - No period at end

4. **Cross-reference with project context (if available):**
   - Does this align with the current stage/phase in PROGRESS.md?
   - Does it relate to any in-progress tasks?
   - Should we note the context in the rationale?

## Step 5: Handle Edge Cases

### If No Staged Changes
Return:
```
❌ Error: No staged changes found.

Please stage files first:
  git add <files>
  git add .  (stage all changes)

Then run /commit again.
```

### If Too Many Changes (>20 files or >500 lines)
Warn the user:
```
⚠️ Warning: Large changeset detected

Files: X files
Lines: +Y -Z

Consider breaking this into smaller, focused commits for better history:
  1. Core functionality changes
  2. Type definition updates
  3. Documentation updates
  4. Test additions

Would you like to proceed with a single commit or split it up?
```

Then wait for user response before suggesting a message.

### If Only Documentation Changes
Use `docs:` type and mention which docs were updated.

### If Mixed Types (feature + docs + config)
Warn about mixed types and suggest splitting, or use the primary type if user wants to proceed.

### If No Project Context Available
```
ℹ️ Note: No project configuration found (.claude/commit-config.json).
Using standard conventional commits format with intelligent scope detection.

To customize for this project, run: /commit-setup
```

Then proceed with the commit message suggestion.

## Step 6: Present Suggestion

Format your suggestion as follows:

```
📝 Suggested commit message:
┌─────────────────────────────────────────────┐
│ type(scope): brief description              │
└─────────────────────────────────────────────┘

📊 Changes summary:
  Files: X files
  Lines: +Y -Z (if available)

🎯 Rationale:
  Type: [Why this type was chosen]
  Scope: [Why this scope was chosen]
  Context: [Project context if PROGRESS.md exists, otherwise "Standard conventional commits"]

📋 Staged files:
  [List the key files that were changed]
```

## Step 7: Offer Options

After presenting the suggestion, ask:

```
How would you like to proceed?
1. ✅ Accept this message
2. ✏️ Revise (tell me what to change)
3. 🔄 Try a different approach
4. ❌ Cancel
```

Wait for user feedback and adjust as needed.

## Important Guidelines

1. **Be flexible** - Work with or without project configuration
2. **Keep messages under 50 characters** - This is a hard requirement
3. **Use imperative mood** - "add" not "added", "fix" not "fixed"
4. **Be specific but concise** - "add JWT validation" not "add auth stuff"
5. **Match project context if available** - But don't require it
6. **Single-line messages only** - No body, no footer (keep it brief)
7. **Lowercase descriptions** - No capital letters, no period at end
8. **Don't fail if files are missing** - Gracefully fall back to defaults

## Scope Detection Examples

### Next.js/React Project
```
src/app/api/auth/route.ts → api
src/components/ui/Button.tsx → ui
src/app/page.tsx → pages
src/lib/utils.ts → lib
package.json → deps
```

### Python Project
```
api/routes/users.py → api
models/user.py → models
utils/helpers.py → utils
tests/test_api.py → test
requirements.txt → deps
```

### Rust Project
```
src/lib.rs → lib
src/main.rs → bin
tests/integration_test.rs → test
Cargo.toml → deps
```

### Generic/Unknown Project
```
README.md → docs
config.yml → config
.gitignore → chore
```

## Quality Checklist

Before presenting your suggestion, verify:
- [ ] Analyzed git diff to understand changes
- [ ] Chose correct commit type
- [ ] Selected appropriate scope (or omitted if broad)
- [ ] Used imperative mood
- [ ] Kept message under 50 characters
- [ ] Used lowercase (no period at end)
- [ ] Provided clear rationale
- [ ] Listed staged files
- [ ] Offered clear next steps to user
- [ ] Handled missing config files gracefully

## Remember

Your goal is to help the user write consistent, meaningful commit messages that:
1. Follow the Conventional Commits standard
2. Work with any project (with or without configuration)
3. Are clear and descriptive
4. Maintain a clean git history

Be helpful, be concise, be flexible, and always explain your reasoning!
