# ── Stage 1: Build ─────────────────────────────────────────────────────────────
FROM node:22-alpine AS builder
WORKDIR /app

# Install deps (npm install regenerates lock file, --legacy-peer-deps handles
# TanStack peer conflicts)
COPY package*.json ./
RUN npm install --legacy-peer-deps

# Copy full source — vite.config.ts imports from scripts/ at build time
COPY . .

# Build with node-server Nitro preset instead of vercel.
# Output lands in .output/server/index.mjs (plain Node HTTP server).
ENV NITRO_PRESET=node-server
RUN npx vite build

# ── Stage 2: Run ───────────────────────────────────────────────────────────────
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=8080

# Nitro node-server output is fully self-contained in .output/
COPY --from=builder /app/.output ./.output

EXPOSE 8080
CMD ["node", ".output/server/index.mjs"]
