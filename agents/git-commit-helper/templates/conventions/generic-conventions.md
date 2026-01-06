# Git Commit Conventions - Generic Project

**Format:** Conventional Commits
**Reference:** https://www.conventionalcommits.org/

---

## Commit Message Format

```
type(scope): description
```

**Example:** `feat(api): add user authentication`

---

## Commit Types

| Type | When to Use | Examples |
|------|-------------|----------|
| **feat** | New feature or enhancement | Add login, implement caching |
| **fix** | Bug fix | Fix validation error, correct typo |
| **docs** | Documentation changes only | Update README, add API docs |
| **refactor** | Code restructuring (no behavior change) | Extract helper, reorganize modules |
| **perf** | Performance improvements | Optimize queries, reduce bundle size |
| **test** | Add or update tests | Add unit tests, update fixtures |
| **style** | Code style/formatting only | Format code, fix linting |
| **chore** | Maintenance tasks | Update dependencies, configure tools |
| **build** | Build system changes | Update webpack, modify build scripts |
| **ci** | CI/CD changes | Add GitHub Actions, update pipeline |

---

## Scope Guidelines

Scopes help identify which part of the codebase changed:

| Scope | Common Files/Patterns | Examples |
|-------|----------------------|----------|
| **docs** | `*.md`, `docs/*` | README, documentation |
| **config** | `*.config.*`, `.env*` | Configuration files |
| **deps** | `package.json`, `requirements.txt` | Dependencies |
| **test** | `tests/*`, `*.test.*` | Test files |
| **ci** | `.github/*`, `.gitlab-ci.yml` | CI/CD files |

**If changes affect multiple areas:** Use the primary scope or omit the scope.

---

## Message Format Rules

1. **Length:** Subject line max 50 characters
2. **Mood:** Use imperative ("add" not "added")
3. **Case:** Lowercase description
4. **Punctuation:** No period at end
5. **Body:** Optional (keep brief for most commits)

---

## Examples

### Good Examples

```
feat(api): add user authentication
fix(validation): correct email regex pattern
docs: update installation instructions
refactor(utils): extract date formatting helpers
perf(database): add index on user queries
test(api): add integration tests for auth
style: format codebase with prettier
chore(deps): update dependencies to latest
build: optimize production bundle size
ci: add automated testing workflow
```

### Bad Examples

```
Added new feature          ❌ (past tense, vague)
Fix bug.                   ❌ (capitalized, period, vague)
Updated stuff              ❌ (vague, past tense)
feat(api): Added the user authentication feature and updated docs  ❌ (too long, past tense)
```

---

## Quick Decision Tree

```
Is it a new feature?
└─ YES → feat(scope): description
└─ NO ↓

Is it fixing a bug?
└─ YES → fix(scope): description
└─ NO ↓

Is it documentation only?
└─ YES → docs(scope): description
└─ NO ↓

Is it improving performance?
└─ YES → perf(scope): description
└─ NO ↓

Is it restructuring code?
└─ YES → refactor(scope): description
└─ NO ↓

Is it adding/updating tests?
└─ YES → test(scope): description
└─ NO ↓

Is it styling/formatting?
└─ YES → style(scope): description
└─ NO ↓

Is it dependencies/config?
└─ YES → chore(scope): description
```

---

## Tips

- **Be specific:** "add JWT validation" > "add auth"
- **Use imperative mood:** Think "This commit will..."
- **Keep it short:** Focus on WHAT changed, not HOW
- **Be consistent:** Follow your team's patterns
- **When in doubt:** Use the /commit command to get suggestions

---

**Need help?** Run `/commit` to analyze your changes and get a suggested message!
