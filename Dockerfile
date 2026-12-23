# Builds the static demo and serves it with nginx as a non-root user.
FROM node:24-alpine AS build
WORKDIR /app
RUN npm install -g pnpm@10.27.0
COPY . .
RUN pnpm install --frozen-lockfile && pnpm --filter @lhs/demo build

FROM nginxinc/nginx-unprivileged:1.31-alpine
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/apps/demo/dist /usr/share/nginx/html
EXPOSE 8080
