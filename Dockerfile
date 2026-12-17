# Crewlly landing: Next.js site + API (/api/lead) in one Node server.
# Build:  docker compose build      Run: docker compose up -d

ARG NODE_VERSION=22-alpine

# --- dependencies -------------------------------------------------------------
FROM node:${NODE_VERSION} AS deps
WORKDIR /app
RUN apk add --no-cache libc6-compat
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

# --- build --------------------------------------------------------------------
FROM node:${NODE_VERSION} AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Public values baked into the pages at build time.
ARG NEXT_PUBLIC_SITE_URL=https://crewlly.com
# The build fails while the legal texts still have [PLACEHOLDERS]; set to 1 only for a non-public preview.
ARG ALLOW_LEGAL_PLACEHOLDERS=0
ENV NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SITE_URL} \
    ALLOW_LEGAL_PLACEHOLDERS=${ALLOW_LEGAL_PLACEHOLDERS} \
    NEXT_TELEMETRY_DISABLED=1

RUN npm run build

# --- runtime ------------------------------------------------------------------
FROM node:${NODE_VERSION} AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

RUN addgroup -S -g 1001 nodejs && adduser -S -u 1001 -G nodejs nextjs

COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/robots.txt >/dev/null || exit 1

CMD ["node", "server.js"]
