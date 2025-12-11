
FROM node:20-alpine AS builder
WORKDIR /app
# Si deseas procesos de build (no necesarios en HTML/JS puro).
# Aquí sólo copiamos.
COPY public/ /app/public/

FROM nginx:alpine
COPY --from=builder /app/public/ /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
