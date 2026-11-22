import { chatHandler } from '../server/handlers.js';

/**
 * Vercel Serverless Function — POST /api/chat
 *
 * Vercel cannot run the long-lived Express server in `server.ts`, which is why
 * chat used to 404 in production. This file exposes the same handler logic as a
 * serverless function so the deployed site works.
 */
export default chatHandler;
