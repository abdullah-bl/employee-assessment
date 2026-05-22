# ═══════════════════════════════════════════════════
# Employee Assessment System - Docker for fly.io
# Optimized multi-stage build for minimal image size
# ═══════════════════════════════════════════════════

FROM node:20-alpine AS base

# Install all dependencies (including devDependencies) for the build
FROM base AS deps
RUN apk add --no-cache python3 make g++
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci && \
    ARCH="$(node -p "process.arch")" && \
    LIGHTNINGCSS_VERSION="$(node -p "JSON.parse(require('fs').readFileSync('node_modules/lightningcss/package.json','utf8')).version")" && \
    OXIDE_VERSION="$(node -p "JSON.parse(require('fs').readFileSync('node_modules/@tailwindcss/oxide/package.json','utf8')).version")" && \
    npm install --no-save \
      "lightningcss-linux-${ARCH}-musl@${LIGHTNINGCSS_VERSION}" \
      "@tailwindcss/oxide-linux-${ARCH}-musl@${OXIDE_VERSION}" && \
    npm cache clean --force

# Build the application
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Production runner - standalone output only (no full node_modules copy)
FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production

RUN addgroup -g 1001 -S nodejs && \
    adduser -S nextjs -u 1001

COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/data ./data-default
RUN mkdir -p /app/data && chown nextjs:nodejs /app/data

USER nextjs

EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"
ENV NODE_OPTIONS="--max-old-space-size=512"

CMD ["node", "server.js"]
