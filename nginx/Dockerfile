# Stage 1: Build React Application
FROM node:24-alpine AS frontend-build

WORKDIR /app

COPY frontend/package*.json ./

RUN npm ci

COPY frontend/ ./

RUN npm run build


# Stage 2: Nginx Production Server
FROM nginx:alpine

COPY --from=frontend-build /app/dist /usr/share/nginx/html

COPY nginx/conf.d/ /etc/nginx/conf.d/

EXPOSE 80