import express from 'express';
import cors from 'cors';
import { ENV } from './config'; // Imports our validated env and redis client
import leaderboardRoutes from './routes/leaderboard.route';

const app = express();

/**
 * Middleware
 */
app.use(cors());
app.use(express.json());

/**
 * Health Check (Keep this for basic monitoring)
 */
app.get('/health', (_req, res) => {
  res.json({ status: "Leaderboard Service is running" });
});

/**
 * Routes 
 * We use /v1 as the base to stay organized
 */
app.use('/v1', leaderboardRoutes);

/**
 * Global Error Handler
 * This works perfectly with our asyncHandler to catch any Redis or Logic errors
 */
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('🔥 System Error:', err.message);
  res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(ENV.PORT, () => {
  console.log(`🚀 Leaderboard Service running on PORT ${ENV.PORT}`);
  console.log(`🔗 SSE Stream: http://localhost:${ENV.PORT}/v1/stream`);
});