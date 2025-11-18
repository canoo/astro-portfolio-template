# Reusable AI-Agent Template Branch — Usage

This repository contains a reusable branch `ai-agent-template` with files you can import into any new project to bootstrap agent-friendly documentation and rules.

What’s included:
- `.aiassistant/templates/AGENT_PROJECT_TEMPLATE.md` — a generic, agent-agnostic project guide with placeholders.
- `.aiassistant/templates/PROJECT_RULES.template.md` — generalized rules/guidelines you can adapt per project.
- `.aiassistant/README.md` — quick overview.
- `scripts/import-ai-agent-template.sh` — a helper script to pull these files into another repo.

## 1) Create/Push the template branch once (in this repo)
If you haven’t pushed the branch yet:

```bash
# from this repo
git checkout ai-agent-template
git add -A && git commit -m "chore(template): add agent templates and usage"
# set the upstream remote if needed, then push
# git remote add origin <your-remote-url>
git push -u origin ai-agent-template
```

## 2) Import into a new project (three options)

Option A — Use the helper script (recommended):
```bash
# In your NEW project repo root
# One-time: download the script (if not already present in this project)
curl -fsSL -o scripts/import-ai-agent-template.sh \
  https://raw.githubusercontent.com/<your-user-or-org>/<your-repo>/ai-agent-template/scripts/import-ai-agent-template.sh
chmod +x scripts/import-ai-agent-template.sh

# Run it: pass the remote URL of THIS template repo and optional branch name
./scripts/import-ai-agent-template.sh git@github.com:<your-user-or-org>/<your-repo>.git ai-agent-template .
```

Option B — Git sparse checkout (no script):
```bash
# In your NEW project repo root
TEMPLATE_REMOTE=git@github.com:<your-user-or-org>/<your-repo>.git
BRANCH=ai-agent-template

mkdir -p .tmp/template && cd .tmp/template
git init -q
git remote add origin "$TEMPLATE_REMOTE"
git config core.sparseCheckout true
# include only the paths you want
printf "%s\n" \
  ".aiassistant/**" \
  "USAGE_AI_AGENT_TEMPLATE.md" \
  "scripts/import-ai-agent-template.sh" \
  > .git/info/sparse-checkout

git fetch -q --depth 1 origin "$BRANCH"
git checkout -q FETCH_HEAD

# copy into your project
cd ../..
mkdir -p .aiassistant scripts
cp -n -R .tmp/template/.aiassistant/* .aiassistant/
cp -n .tmp/template/scripts/import-ai-agent-template.sh scripts/
cp -n .tmp/template/USAGE_AI_AGENT_TEMPLATE.md ./
chmod +x scripts/import-ai-agent-template.sh
rm -rf .tmp/template
```

Option C — Manual download of the two templates:
- Download `.aiassistant/templates/AGENT_PROJECT_TEMPLATE.md` and `.aiassistant/templates/PROJECT_RULES.template.md` from the `ai-agent-template` branch and place them under `.aiassistant/templates/` in your new project.

## 3) Apply templates in the new project
- Duplicate `AGENT_PROJECT_TEMPLATE.md` to `.aiassistant/AGENT_PROJECT.md` and fill in placeholders for the new project.
- Duplicate `PROJECT_RULES.template.md` into your rules location (e.g., `.aiassistant/rules/ProjectRules.md`) and customize placeholders.
- Commit the files:

```bash
git add .aiassistant scripts USAGE_AI_AGENT_TEMPLATE.md
git commit -m "chore: add AI agent project template and rules"
```

## 4) Keep the template updated
- Update this repo’s `ai-agent-template` branch as your preferred baseline evolves.
- In new projects, re-run the import script to pull updates (it won’t overwrite existing files by default).

## Notes
- The templates are agent-agnostic: suitable for Junie, Gemini, Amazon Q, and others.
- If you use a framework with SSR constraints, document them in the SSR section of the project template.
