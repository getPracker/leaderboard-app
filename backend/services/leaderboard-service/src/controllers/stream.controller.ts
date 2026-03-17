import { Request, Response } from 'express';
import { sseManager } from '../utils/sse-manager';
import { LeaderboardService } from '../services/leaderboard.service';

// GET /v1/scores/stream
export const streamLeaderboard = async (req: Request, res: Response) => {
  sseManager.addClient(res);

  // Immediate sync so the user doesn't see a blank screen while waiting for the next update
  const currentData = await LeaderboardService.getTopScores();
  sseManager.sendToClient(res, currentData);
};