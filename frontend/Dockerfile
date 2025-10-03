# Build stage
FROM node:20-alpine as build

WORKDIR /app
COPY package*.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# Export built files into a shared volume
FROM alpine:3 as export
WORKDIR /usr/share
COPY --from=build /app/build ./frontend_dist
