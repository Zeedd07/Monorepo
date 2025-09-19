FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY apps/products-service/package*.json ./apps/products-service/

# Install dependencies (including dev dependencies for build)
RUN npm install --include=dev

# Install NestJS CLI globally
RUN npm install -g @nestjs/cli

# Copy source code
COPY apps/products-service ./apps/products-service

# Build the application
WORKDIR /app/apps/products-service
RUN npm run build

# Expose port
EXPOSE 3001

# Start the application
CMD ["npm", "run", "start:prod"]
