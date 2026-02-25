# Build stage
# FROM node:18-alpine as build
FROM node:20-alpine as build

WORKDIR /app

# Copy package descriptors
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy application source code
COPY . .

# Build the frontend application
RUN npm run build

# Production server stage
FROM nginx:alpine

# Copy custom Nginx configuration to support the reverse proxy to backend
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy the build output from the build stage to Nginx html directory
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
