# ── Stage 1: Build ─────────────────────────────────────────────────────────────
FROM node:22-alpine AS builder
WORKDIR /app

# Install deps
COPY package*.json ./
RUN npm install --legacy-peer-deps

# Copy full source (scripts/ folder is required by vite.config.ts at build time)
COPY . .

# Build using Vite 8's native config loader so Node 22 strips TypeScript
# directly — this avoids rolldown bundling vite.config.ts and failing to
# resolve the .mjs scripts it imports. NITRO_PRESET=node-server produces
# a self-contained .output/server/index.mjs instead of a Vercel bundle.
ENV NITRO_PRESET=node-server
RUN npx vite build --configLoader=native

# ── Stage 2: Run ───────────────────────────────────────────────────────────────
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=8080

# Nitro node-server output is fully self-contained — no node_modules needed
COPY --from=builder /app/.output ./.output

EXPOSE 8080
CMD ["node", ".output/server/index.mjs"]FROM node:22-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN npm install --legacy-peer-deps

COPY . .

ENV NITRO_PRESET=node-server
RUN npx vite build --configLoader=native

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=8080

COPY --from=builder /app/.output ./.output

EXPOSE 8080
CMD ["node", ".output/server/index.mjs"]
