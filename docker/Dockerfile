ARG NODE_VERSION=24.4

# --- Builder stage ---
FROM node:${NODE_VERSION}-slim AS builder

WORKDIR /var/www/html

RUN apt-get update && apt-get install -y \
    bash \
    curl \
    nano \
 && rm -rf /var/lib/apt/lists/*

COPY --link package.json package-lock.json ./

RUN npm cache clean --force
RUN --mount=type=cache,target=/root/.npm \
    npm ci

COPY --link . .

ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

RUN --mount=type=cache,target=/root/.npm \
    npm prune --production

# --- Run stage ---
FROM node:${NODE_VERSION}-slim AS final

WORKDIR /var/www/html

# Create non-root user
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /var/www/html/public /var/www/html/public
COPY --from=builder --chown=nextjs:nodejs /var/www/html/.next/static /var/www/html/.next/static
COPY --from=builder --chown=nextjs:nodejs /var/www/html/.next/standalone/. /var/www/html/

ENV NODE_OPTIONS="--max-old-space-size=4096"
ENV NODE_ENV=production

USER nextjs

EXPOSE $PORT

ENV HOSTNAME="0.0.0.0"

CMD ["node", "server.js"]