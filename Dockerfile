FROM node:24-bookworm-slim AS build

WORKDIR /app

ENV CI=true

# The native pnpm client needs a system trust store in the slim build image.
RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates \
    && rm -rf /var/lib/apt/lists/*

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
# Use the same pnpm release as local development.
RUN npm install --global "$(node -p 'require("./package.json").packageManager')"
RUN pnpm install --frozen-lockfile

COPY docs ./docs
RUN pnpm build

FROM nginx:alpine AS runtime

# Pull security fixes that landed in Alpine after the base image was published.
RUN apk upgrade --no-cache

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/docs/.vitepress/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
