FROM node:20.19-alpine AS build

WORKDIR /app

ARG VITE_API_URL
ARG VITE_AGENT_ROUTE
ARG VITE_TEAM_ROUTE

ENV VITE_API_URL=$VITE_API_URL
ENV VITE_AGENT_ROUTE=$VITE_AGENT_ROUTE
ENV VITE_TEAM_ROUTE=$VITE_TEAM_ROUTE

COPY package.json package-lock.json ./
RUN npm ci --prefer-offline --no-audit --legacy-peer-deps

COPY src ./src
COPY public ./public
COPY index.html ./
COPY tsconfig.json ./
COPY tsconfig.app.json ./
COPY tsconfig.node.json ./
COPY vite.config.ts ./

RUN npm run build

FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]