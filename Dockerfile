# syntax=docker.io/docker/dockerfile:1

# ---------- Base image ----------
FROM node:22-alpine AS base

# Enable pnpm via Corepack and pin the version from package.json if present.
RUN corepack enable

# ---------- Dependencies ----------
FROM base AS deps
# libc6-compat is recommended on Alpine for some native deps (e.g. sharp).
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

# ---------- Builder ----------
FROM base AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Disable Next.js telemetry during the build.
ENV NEXT_TELEMETRY_DISABLED=1

RUN pnpm build

# ---------- Runner (production image) ----------
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Create a non-root user to run the app.
RUN addgroup --system --gid 1001 nodejs \
 && adduser --system --uid 1001 nextjs

# Public assets and the standalone server output.
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT=3000
# Bind to all interfaces so the container is reachable from the host.
ENV HOSTNAME=0.0.0.0

CMD ["node", "server.js"]
