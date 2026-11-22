import { healthHandler } from '../server/handlers.js';

/**
 * Vercel Serverless Function — GET /api/health
 *
 * Reports which services (chat, voice) are configured so deployment problems
 * are obvious instead of silent.
 */
export default healthHandler;
