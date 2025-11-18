#!/usr/bin/env bash
set -euo pipefail

# import-ai-agent-template.sh
# Import AI agent templates from a remote repository branch into the current project.
#
# Usage:
#   ./scripts/import-ai-agent-template.sh <remote_url> [branch=ai-agent-template] [dest_dir=.]
#
# Examples:
#   ./scripts/import-ai-agent-template.sh git@github.com:your-org/your-template-repo.git
#   ./scripts/import-ai-agent-template.sh https://github.com/your-org/your-template-repo.git ai-agent-template .

REMOTE_URL=${1:-}
BRANCH=${2:-ai-agent-template}
DEST_DIR=${3:-.}

if [[ -z "$REMOTE_URL" ]]; then
  echo "Error: remote_url is required" >&2
  echo "Usage: $0 <remote_url> [branch=ai-agent-template] [dest_dir=.]" >&2
  exit 1
fi

TMP_DIR=$(mktemp -d)
cleanup() { rm -rf "$TMP_DIR" >/dev/null 2>&1 || true; }
trap cleanup EXIT

# Initialize a sparse checkout
pushd "$TMP_DIR" >/dev/null
  git init -q
  git remote add origin "$REMOTE_URL"
  git config core.sparseCheckout true
  # Paths to include from the template repo
  mkdir -p .git/info
  cat > .git/info/sparse-checkout <<'PATTERNS'
.aiassistant/**
scripts/import-ai-agent-template.sh
USAGE_AI_AGENT_TEMPLATE.md
PATTERNS

  git fetch -q --depth 1 origin "$BRANCH"
  git checkout -q FETCH_HEAD
popd >/dev/null

# Copy into destination without overwriting existing files
mkdir -p "$DEST_DIR/.aiassistant" "$DEST_DIR/scripts"

if command -v rsync >/dev/null 2>&1; then
  rsync -a --ignore-existing "$TMP_DIR/.aiassistant/" "$DEST_DIR/.aiassistant/"
  rsync -a --ignore-existing "$TMP_DIR/scripts/import-ai-agent-template.sh" "$DEST_DIR/scripts/" || true
  rsync -a --ignore-existing "$TMP_DIR/USAGE_AI_AGENT_TEMPLATE.md" "$DEST_DIR/" || true
else
  echo "rsync not found; falling back to cp -n (no-clobber)." >&2
  # .aiassistant directory
  if [[ -d "$TMP_DIR/.aiassistant" ]]; then
    (cd "$TMP_DIR/.aiassistant" && find . -type f -print0 | while IFS= read -r -d '' f; do
      mkdir -p "$DEST_DIR/.aiassistant/$(dirname "$f")"
      if [[ ! -e "$DEST_DIR/.aiassistant/$f" ]]; then
        cp "$TMP_DIR/.aiassistant/$f" "$DEST_DIR/.aiassistant/$f"
      else
        echo "Skip existing: $DEST_DIR/.aiassistant/$f"
      fi
    done)
  fi
  # script
  if [[ ! -e "$DEST_DIR/scripts/import-ai-agent-template.sh" ]]; then
    cp "$TMP_DIR/scripts/import-ai-agent-template.sh" "$DEST_DIR/scripts/import-ai-agent-template.sh"
  else
    echo "Skip existing: $DEST_DIR/scripts/import-ai-agent-template.sh"
  fi
  # usage doc
  if [[ ! -e "$DEST_DIR/USAGE_AI_AGENT_TEMPLATE.md" ]]; then
    cp "$TMP_DIR/USAGE_AI_AGENT_TEMPLATE.md" "$DEST_DIR/USAGE_AI_AGENT_TEMPLATE.md"
  else
    echo "Skip existing: $DEST_DIR/USAGE_AI_AGENT_TEMPLATE.md"
  fi
fi

chmod +x "$DEST_DIR/scripts/import-ai-agent-template.sh" || true

echo "Imported AI agent templates into: $DEST_DIR"
echo "Next: Duplicate and customize .aiassistant/templates files for this project."
