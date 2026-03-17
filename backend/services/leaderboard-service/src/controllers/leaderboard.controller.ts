import { Request, Response } from 'express';
import { LeaderboardService } from '../services/leaderboard.service';
import { sseManager } from '../utils/sse-manager';

export const LeaderboardController = {

  // POST /v1/scores
  updateScore: async (req: Request, res: Response) => {
    const { userId, score } = req.body;
    await LeaderboardService.incrementScore(userId, score);
    sseManager.requestBroadcast();
    res.status(202).json({ message: 'Accepted' });
  },

  // GET /v1/scores
  getTopTen: async (_req: Request, res: Response) => {
    const topTen = await LeaderboardService.getTopScores(10);
    res.status(200).json(topTen);
  },

  // GET /v1/scores/:userId
  getPlayerRank: async (req: Request, res: Response) => {
    const userId = req.params.userId as string;
    if (!userId) {
      return res.status(400).json({ error: 'User ID is required' });
    }
    const rankData = await LeaderboardService.getPlayerRank(userId);

    return rankData
      ? res.json(rankData)
      : res.status(404).json({ error: 'Player not found' });
  }
};