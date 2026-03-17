import { Response } from 'express';
import { LeaderboardService } from '../services/leaderboard.service';
import { ENV } from '../config';

class SSEManager {
  // Use a Set to store active responses for O(1) add/delete
  private clients: Set<Response> = new Set();
  private isDirty: boolean = false;
  private broadcastTimer: NodeJS.Timeout | null = null;

  constructor() {
    // Start the throttled broadcast loop
    this.initBroadcastLoop();
  }

  /**
   * Registers a new client connection
   */
  addClient(res: Response) {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
      'X-Accel-Buffering': 'no', // Essential for Nginx/Proxies to not buffer the stream
    });

    this.clients.add(res);

    // Keep-alive heartbeat (every 30s)
    const heartbeat = setInterval(() => {
      res.write(': keep-alive\n\n');
    }, ENV.SSE_HEARTBEAT_MS);

    // Clean up when the user closes the tab
    res.on('close', () => {
      clearInterval(heartbeat);
      this.clients.delete(res);
      console.log(`🔌 Client disconnected. Active clients: ${this.clients.size}`);
    });

    console.log(`📡 New client connected. Active clients: ${this.clients.size}`);
  }

  /**
   * Called by the Controller when a score changes.
   * Flips the 'dirty' flag instead of broadcasting immediately.
   */
  requestBroadcast() {
    this.isDirty = true;
  }

  /**
   * Internal loop to check if we need to send an update.
   * Limits updates to once every 500ms (configurable).
   */
  private initBroadcastLoop() {
    setInterval(async () => {
      if (this.isDirty && this.clients.size > 0) {
        try {
          const topScores = await LeaderboardService.getTopScores(10);
          this.broadcast(topScores);
          this.isDirty = false; // Reset the flag
        } catch (error) {
          console.error('SSE Broadcast Error:', error);
        }
      }
    }, ENV.BROADCAST_INTERVAL_MS);
  }

  /**
   * Sends the actual payload to all connected clients
   */
  private broadcast(data: any) {
    const payload = `data: ${JSON.stringify(data)}\n\n`;
    this.clients.forEach((client) => {
      client.write(payload);
    });
  }

  /**
   * Helper to send data to a single client (e.g., on initial connect)
   */
  sendToClient(res: Response, data: any) {
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  }
}

export const sseManager = new SSEManager();