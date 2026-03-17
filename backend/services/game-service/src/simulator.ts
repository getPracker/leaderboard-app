import axios from 'axios';

// 1. Fix the default URL to include the /leaderboard/ prefix
const API_URL = process.env.LEADERBOARD_API_URL || 'http://leaderboard-service:4000/v1/scores';
const UPDATE_INTERVAL = parseInt(process.env.UPDATE_INTERVAL || '2000', 10);

const USERS: string[] = ['prakhar', 'alice', 'bob', 'charlie', 'dave', 
  'eve', 'frank', 'grace', 'heidi', 'ivan'];

const sendScoreUpdate = async (): Promise<void> => {
    const userId = USERS[Math.floor(Math.random() * USERS.length)];
    const score = Math.floor(Math.random() * 100) + 1;
    
    try {
        // 2. Use the new property names: userId and score
        const response = await axios.post(API_URL, {
            userId,
            score
        });

        // We use status 202 (Accepted) or 200 (OK) based on your Controller
        if (response.status === 200 || response.status === 202) {
            console.log(`[Simulator] Updated ${userId}: +${score} points`);
        }
    } catch (error: any) {
        // Log the status code to help debug 404s or 500s
        const status = error.response?.status;
        console.log(`[Simulator] Error (${status}) for ${userId}:`, error.message);
    }
}

console.log(`🚀 Simulator started. Target: ${API_URL}`);

setInterval(sendScoreUpdate, UPDATE_INTERVAL);