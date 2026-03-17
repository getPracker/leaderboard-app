import { Router } from 'express';
import { LeaderboardController } from '../controllers/leaderboard.controller';
import { streamLeaderboard } from '../controllers/stream.controller';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

/**
 * @route   POST /v1/scores
 * @desc    Update a player's score
 */
router.post('/scores', asyncHandler(LeaderboardController.updateScore));

/**
 * @route   GET /v1/scores
 * @desc    Get static top 10 leaderboard
 */
router.get('/scores', asyncHandler(LeaderboardController.getTopTen));

/**
 * @route   GET /v1/scores/:userId
 * @desc    Get rank and score for a specific player
 */
router.get('/scores/:userId', asyncHandler(LeaderboardController.getPlayerRank));

/**
 * @route   GET /v1/leaderboard/stream
 * @desc    Open SSE connection for real-time updates
 */
router.get('/stream', asyncHandler(streamLeaderboard));

export default router;