import { redis } from '../config';

export const LeaderboardService = {
  /**
   * Updates a user's score in the sorted set.
   * Redis command: ZINCRBY
   */
  incrementScore: async (userId: string, score: number): Promise<string> => {
    // We use ZINCRBY so that if the user exists, we add to their score.
    // If they don't exist, Redis creates them with this score.
    return await redis.zincrby('leaderboard', score, userId);
  },

  /**
   * Retrieves the top X players.
   * Redis command: ZREVRANGE (with WITHSCORES)
   */
  getTopScores: async (limit: number = 10) => {
    // Returns array: ["user1", "100", "user2", "90"]
    const rawData = await redis.zrevrange('leaderboard', 0, limit - 1, 'WITHSCORES');
    
    const formattedData = [];
    for (let i = 0; i < rawData.length; i += 2) {
      formattedData.push({
        userId: rawData[i],
        score: parseInt(rawData[i + 1], 10),
        rank: (i / 2) + 1
      });
    }
    return formattedData;
  },

  /**
   * Retrieves a specific player's rank and score.
   * Redis commands: ZREVRANK (0-indexed rank) and ZSCORE
   */
  getPlayerRank: async (userId: string) => {
    // 1. Get rank (0-based, where highest score is 0)
    const rank = await redis.zrevrank('leaderboard', userId);
    
    // 2. Get score
    const score = await redis.zscore('leaderboard', userId);

    if (rank === null || score === null) {
      return null;
    }

    return {
      userId,
      score: parseInt(score, 10),
      rank: rank + 1 // Convert to 1-based rank
    };
  }
};