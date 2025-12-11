# Imagen base
FROM node:20-alpine

# Carpeta de trabajo
WORKDIR /usr/src/app

# Copiar solo package.json
COPY package.json ./

# Instalar dependencias sin dev
RUN npm install --omit=dev

# Copiar código
COPY src/ ./src

# Variables por defecto
ENV NODE_ENV=production

# Exponer puerto
EXPOSE 3000

# Comando de inicio
CMD ["node", "src/index.js"]
