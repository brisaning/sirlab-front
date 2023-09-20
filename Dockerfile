# Establece la imagen base que se utilizará. Puedes usar una imagen oficial de Node.js.
FROM node:18 as build

# Establece el directorio de trabajo dentro del contenedor.
WORKDIR /app

# Copia los archivos de tu proyecto (excepto los que estén en .dockerignore) al directorio de trabajo del contenedor.
COPY . .

# Instala las dependencias de Node.js.
RUN npm install

# Genera la aplicación Angular (esto generará la carpeta 'dist' en tu directorio de trabajo).
RUN npm run build

# Configura una imagen Nginx para servir la aplicación Angular generada.
FROM nginx:alpine

# Copia los archivos generados en el paso anterior al directorio de trabajo de Nginx.
COPY --from=build /app/dist /usr/share/nginx/html

# Expone el puerto 80 para que la aplicación sea accesible desde fuera del contenedor.
EXPOSE 80

# Comando para iniciar Nginx y servir la aplicación Angular.
CMD ["nginx", "-g", "daemon off;"]
