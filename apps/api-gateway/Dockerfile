FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY apps/api-gateway/package*.json ./apps/api-gateway/

# Install dependencies (including dev dependencies for build)
RUN npm install --include=dev

# Install NestJS CLI globally
RUN npm install -g @nestjs/cli

# Copy source code
COPY apps/api-gateway ./apps/api-gateway

# Build the application
WORKDIR /app/apps/api-gateway
RUN npm run build

# Expose port
EXPOSE 3000

# Start the application
CMD ["npm", "run", "start:prod"]
