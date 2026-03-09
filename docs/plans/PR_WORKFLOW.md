# Pull Request Workflow Guide

## Overview

All changes to the `main` branch must go through Pull Requests. Direct pushes to `main` are not allowed.

## Standard Workflow

### 1. Start a New Feature

```bash
# Ensure you're on main and up to date
git checkout main
git pull origin main

# Create a new feature branch
git checkout -b feature/your-feature-name

# Or use the Claude naming convention
git checkout -b claude/claude-md-<session-id>-<hash>
```

### 2. Make Changes and Commit

```bash
# Make your changes, then stage and commit
git add .
git commit -m "feat: add new feature description"

# Make multiple commits as needed
git commit -m "fix: resolve issue with X"
```

### 3. Push Feature Branch

```bash
# Push your branch to GitHub (first time)
git push -u origin feature/your-feature-name

# Subsequent pushes
git push
```

### 4. Create Pull Request

1. Go to https://github.com/OneNous/v10
2. Click "New Pull Request" or "Compare & pull request"
3. Select: `feature/your-feature-name` → `main`
4. Fill in:
   - **Title**: Clear description of changes
   - **Description**: What changed and why
   - **Reviewers**: Assign if needed
5. Click "Create Pull Request"

### 5. After PR is Merged

```bash
# Switch back to main
git checkout main

# Pull the latest changes (including your merged PR)
git pull origin main

# Delete your local feature branch (optional)
git branch -d feature/your-feature-name

# Delete remote branch (if not auto-deleted)
git push origin --delete feature/your-feature-name
```

## Branch Naming Conventions

- **Feature branches**: `feature/<description>` (e.g., `feature/add-contact-form`)
- **Bug fixes**: `fix/<description>` (e.g., `fix/nav-overlapping-issue`)
- **Claude branches**: `claude/claude-md-<session-id>-<hash>`
- **Hotfixes**: `hotfix/<description>` (e.g., `hotfix/critical-security-patch`)

## Commit Message Format

Use conventional commits format:

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `refactor:` - Code refactoring
- `style:` - Formatting, missing semi-colons, etc.
- `test:` - Adding tests
- `chore:` - Maintenance tasks

Examples:

```
feat: add Speed Insights integration
fix: resolve navigation overlapping issue
docs: update PR workflow documentation
refactor: reorganize component structure
```

## Important Rules

1. ✅ **Always** create a feature branch for changes
2. ✅ **Always** push feature branches, not `main`
3. ✅ **Always** create a PR to merge to `main`
4. ❌ **Never** push directly to `main`
5. ❌ **Never** force push to `main` (unless explicitly required and coordinated)

## Setting Up Branch Protection (GitHub Admin)

To enforce this workflow, set up branch protection rules on GitHub:

1. Go to: Settings → Branches → Add rule
2. Branch name pattern: `main`
3. Enable:
   - ✅ Require a pull request before merging
   - ✅ Require approvals (1 or more)
   - ✅ Require status checks to pass
   - ✅ Require branches to be up to date before merging
   - ✅ Include administrators
4. Save changes

This will prevent direct pushes to `main` and require PRs for all changes.

## Troubleshooting

### Accidentally committed to main?

```bash
# Create a branch from current main (saves your work)
git checkout -b feature/save-my-changes

# Reset main to match remote
git checkout main
git reset --hard origin/main

# Continue working on your feature branch
git checkout feature/save-my-changes
```

### Need to update your branch with latest main?

```bash
# On your feature branch
git checkout feature/your-feature-name

# Fetch latest changes
git fetch origin

# Merge or rebase main into your branch
git merge origin/main
# OR
git rebase origin/main

# Resolve any conflicts, then push
git push
```

### PR has conflicts?

```bash
# On your feature branch
git checkout feature/your-feature-name
git fetch origin
git merge origin/main

# Resolve conflicts, then
git add .
git commit -m "fix: resolve merge conflicts"
git push
```
