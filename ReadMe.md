Markdown
# Real-Time Leaderboard App

A high-performance, full-stack application demonstrating real-time data streaming using a distributed architecture. The system tracks player scores in a Redis Sorted Set and broadcasts updates to clients via Server-Sent Events (SSE).

---

## Demo Video
[![Video Title](https://img.youtube.com/vi/OjC-qhyB7qg/maxresdefault.jpg)](https://youtu.be/OjC-qhyB7qgg)


## Setup Summary

### 1. Infrastructure and Backend
Navigate to the `/backend` directory and run:
```bash
docker-compose up --build
```
This starts the following services:

- Leaderboard Service: API and SSE Hub (Port 4000)

- Redis Store: High-speed ranking engine (Port 6379)

- Redis Insight: Database GUI (Port 5540)

- Game Simulator: Automated score generator

### 2. Frontend
Navigate to the `/frontend` directory and run:

```Bash
npm install
npm run dev
```
### 3. Access Points
- UI: http://localhost:5173
- Redis GUI: http://localhost:5540
- API Health: http://localhost:4000/health

## Tech Stack
### Backend (Distributed Services)

- **Node.js and TypeScript:** Core runtime and type-safe development.

- **Express:** Web framework for the API and SSE streaming.

- **Redis:** Primary data store using Sorted Sets (ZSETs) for O(log N) ranking complexity.

- **Docker and Docker Compose:** Containerization and service orchestration.

- **Ioredis:** Redis client with connection pooling and retry logic.

## Frontend (Real-Time UI)
- **React (Vite):** Modern UI library for reactive components.

- **Tailwind CSS:** Utility-first styling for the dark-themed aesthetic.

- **Framer Motion:** Advanced layout animations for smooth ranking transitions.

- **Axios:** For handling RESTful score updates.

## System Architecture
The project implements an Event-Driven Architecture:

**Game Simulator:** Generates concurrent traffic by POSTing random scores to the API.

**Leaderboard Service:**

- Receives scores and updates the Redis ZSET.

- Maintains persistent HTTP connections (SSE) with clients.

- Pushes the updated Top 10 list only when data changes.

**Redis Store:** Acts as the "Source of Truth," handling atomic increments and real-time sorting.

**Leaderboard UI:** Listens to the SSE stream and uses Framer Motion to animate rank changes.

## Key Features
- **SSE Streaming:** Efficient one-way server-to-client communication. Unlike WebSockets, SSE is lighter on resources for read-only streams and handles reconnection automatically.

- **Smooth Layout Transitions:** Players physically slide to new positions when they swap ranks using Framer Motion's Layout API, preventing visual jumping.

- **Leader Notifications:** A dedicated component that detects and announces when a new player takes the #1 spot using real-time comparison.

- **Defensive API Design:** Built-in environment variable validation, numeric score enforcement, and global error handling.

## API Endpoints
### Leaderboard API
```
POST /v1/scores

Update a player's score.

Body: { "userId": "string", "score": number }
```
```
GET /v1/scores/:id

Get rank of user by Id
```
```
GET /v1/stream

Establish an SSE connection to receive the Top 10 rankings.
```


## Environment Variables

### Backend (/services/leaderboard-service/.env)
```
PORT=4000
REDIS_URL=redis://redis-store:6379
NODE_ENV=development
```
### Frontend (/leaderboard-ui/.env)
```Plaintext
VITE_API_URL=http://localhost:4000/v1
```

## Future Enhancements
**Horizontal Scaling:** Implementing Redis Pub/Sub to sync multiple backend instances for high availability.

**Persistence Layer:** Adding MongoDB or PostgreSQL for historical daily snapshots and analytics.