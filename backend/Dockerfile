FROM node:18-alpine

WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar dependencias
RUN npm install --production

# Copiar código fuente
COPY . .

# Crear directorio de media
RUN mkdir -p /app/media

# Exponer puerto
EXPOSE 3000

# Comando de inicio
CMD ["node", "server.js"]
