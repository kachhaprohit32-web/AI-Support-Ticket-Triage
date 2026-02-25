#FROM node:18-alpine

FROM node:20-alpine

WORKDIR /app

# Copy package descriptors
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy application source code
COPY . .

# Expose backend port
EXPOSE 3001

# Command to run the backend server
CMD ["npm", "start"]
