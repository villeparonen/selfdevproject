# Git Hooks Setup

## Pre-commit Hook: Docs Sync Reminder

**Purpose:** Ensure that `docs/` and `.github/copilot-instructions.md` stay synchronized.

### How it works

When you try to commit:

```bash
git commit -m "docs: update vision"
```

The pre-commit hook checks:

1. **Are docs/ files staged?** ✅ Yes
2. **Is copilot-instructions.md also staged?** ❌ No
3. **Result:** Hook blocks commit and reminds you to update copilot-instructions.md

### Expected behavior

**Scenario 1: Modify docs/ without updating copilot-instructions**

```bash
$ git add docs/vision.md
$ git commit -m "docs: update vision"

⚠️  WARNING: You modified files in docs/ but not .github/copilot-instructions.md

Remember to update copilot-instructions.md to stay synchronized:

1. Update the relevant section in .github/copilot-instructions.md
2. Stage it: git add .github/copilot-instructions.md
3. Commit together: git commit -m "docs: update [feature] in vision and Copilot instructions"

Skip this check with: git commit --no-verify
```

**Scenario 2: Both files modified (correct behavior)**

```bash
$ git add docs/vision.md .github/copilot-instructions.md
$ git commit -m "docs: update MVP definition in vision and Copilot instructions"

✅ Commit succeeds (both synchronized)
```

### Override if needed

If you absolutely need to skip this check (rare):

```bash
git commit --no-verify
```

### Setup (first time)

If `.husky/` was not created during project init:

```bash
cd selfdevproject
chmod +x .husky/pre-commit
```

That's it. The hook is now active for all commits in this repository.

### Cost

- **0€** - This runs locally on your machine
- No cloud services, no GitHub Actions, no API calls
- Just checks git staging area (milliseconds)

---

**This keeps your docs and Copilot instructions synchronized automatically.**
