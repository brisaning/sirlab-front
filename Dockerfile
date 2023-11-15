# Stage 1: Compile and Build angular codebase

# Use official node image as the base image
FROM node:12.16.3 as build

# Set the working directory
WORKDIR /usr/local/app

# Add the source code to app
COPY ./ /usr/local/app/

#WORKDIR /usr/local/app/admindeudas
# Install all the dependencies
RUN npm install

# Generate the build of the application
RUN npm run build --prod

#Rename the main-e5.js a main.js
WORKDIR /usr/local/app/dist
RUN mv main-es2015.js main.js

# Stage 2: Serve app with nginx server

# Use official nginx image as the base image
FROM nginx:latest

# Copy the build output to replace the default nginx contents.
COPY --from=build /usr/local/app/dist /usr/share/nginx/html

# Expose port 80
EXPOSE 80