# Imagen base de Node.js
FROM node:20

# Directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiar archivos
COPY package*.json ./
RUN npm install

COPY . .

RUN npx prisma generate

# Compilar TypeScript
RUN npm run build

EXPOSE 3000

# Comando por defecto
CMD ["node", "dist/index.js"]
