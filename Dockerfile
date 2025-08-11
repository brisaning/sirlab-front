# Build Stage with Bitnami Node.js
FROM bitnami/node:18.18.0 AS build-env

WORKDIR /app

COPY . ./

RUN npm install
RUN npm run build

# Production Stage with Bitnami NGINX
FROM bitnami/nginx:1.13.9

# Remove the default Bitnami welcome page
RUN rm -rf /app/nginx/html/*

# Copy the built Angular app to NGINX's web root
COPY --from=build-env /app/dist/sirlab/ /app/nginx/html/

# Copy custom NGINX config
COPY nginx.conf /opt/bitnami/nginx/conf/server_blocks/default.conf

# The default CMD is already set in the Bitnami image, no need to override
