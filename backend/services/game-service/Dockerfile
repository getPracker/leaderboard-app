FROM node:20-alpine

WORKDIR /app

# Copy root package files
COPY package*.json ./
# Copy game-service specific package file
COPY services/game-service/package.json ./services/game-service/

# Install dependencies (will install axios and root deps)
RUN npm install

# Copy source
COPY . .

# Start the simulator using the workspace flag
CMD ["npm", "start", "-w", "game-service"]