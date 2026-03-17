/**
 * This file ensures that if you forget to add REDIS_URL to your .env, the app crashes immediately with a helpful error.
 */

import dotenv from 'dotenv';

dotenv.config();

const getEnv = (key: string, required = true): string => {
    const value = process.env[key];
    if(!value && required) {
        throw new Error(`Missing environment variable: ${key}`);
    }
    return value || '';
};

export const ENV = {
  PORT: parseInt(getEnv('PORT', false) || '4000', 10),
  REDIS_URL: getEnv('REDIS_URL'),
  NODE_ENV: getEnv('NODE_ENV', false) || 'development',
  SSE_HEARTBEAT_MS: 30000,
  BROADCAST_INTERVAL_MS: 500
};