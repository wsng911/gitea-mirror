FROM oven/bun:latest AS builder
WORKDIR /app
RUN apt-get update && apt-get install -y git && rm -rf /var/lib/apt/lists/* && git config --global user.email "dev@example.com" && git config --global user.name "dev"
COPY package.json bun.lockb ./
RUN bun install --frozen-lockfile
COPY . .
RUN git init && git add -A && git commit -m "init" || true
RUN bun run build
FROM oven/bun:latest
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./
RUN mkdir -p /app/data
ENV NODE_ENV=production
EXPOSE 4321
CMD ["bun","dist/index.js"]
