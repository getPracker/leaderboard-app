# Use a lightweight Node image
FROM node:20-alpine

# Set the working directory
WORKDIR /app

# Copy package files from the root and service folder (for workspaces)
COPY package*.json ./
COPY services/leaderboard-service/package.json ./services/leaderboard-service/

# Install dependencies (only for this service)
RUN npm install

# Copy the rest of the source code
COPY . .

# Expose the port
EXPOSE 4000

# Start the app
CMD ["npm", "run", "dev", "--workspace=leaderboard-service", "--", "-L"]