#!/bin/bash
# ─────────────────────────────────────────────
# Kaliyugaa Web — one-command deploy
# Usage:  bash deploy.sh
# ─────────────────────────────────────────────
set -euo pipefail

echo ""
echo "▸ Kaliyugaa Web Deploy"
echo "───────────────────────────────────────"

# ── 1. Check Node ──────────────────────────
if ! command -v node &>/dev/null; then
  echo "✗ Node.js not found. Install v20+ from https://nodejs.org and re-run."
  exit 1
fi
NODE_VER=$(node -e "process.stdout.write(process.versions.node)")
echo "✓ Node $NODE_VER"

# ── 2. Install deps ────────────────────────
echo "▸ Installing dependencies..."
npm ci --silent
echo "✓ Dependencies ready"

# ── 3. Build ───────────────────────────────
echo "▸ Building..."
npm run build
echo "✓ Build complete"

# ── 4. Start ───────────────────────────────
PORT="${PORT:-8080}"
echo ""
echo "✓ Ready. Starting on port $PORT"
echo "  Open → http://localhost:$PORT"
echo ""

PORT=$PORT node scripts/with-app-env.mjs node server/index.mjs
