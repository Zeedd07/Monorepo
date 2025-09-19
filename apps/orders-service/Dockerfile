FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY apps/orders-service/package*.json ./apps/orders-service/

# Install dependencies (including dev dependencies for build)
RUN npm install --include=dev

# Install NestJS CLI globally
RUN npm install -g @nestjs/cli

# Copy source code
COPY apps/orders-service ./apps/orders-service

# Build the application
WORKDIR /app/apps/orders-service
RUN npm run build

# Expose port
EXPOSE 3002

# Start the application
CMD ["npm", "run", "start:prod"]
