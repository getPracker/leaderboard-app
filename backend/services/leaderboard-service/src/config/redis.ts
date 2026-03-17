import Redis from "ioredis";
import { ENV } from './env';

export const redis = new Redis(ENV.REDIS_URL);

redis.on('connect', () => console.log('Connected to Redis'));
redis.on('error', (err) => console.log('Redis Connection Error', err));