import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { chatHandler, healthHandler, ttsHandler } from "./server/handlers";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes. These use the same handlers as the Vercel functions in `api/`,
  // so local development and production behave identically.
  app.all("/api/health", healthHandler);
  app.all("/api/chat", chatHandler);
  app.all("/api/tts", ttsHandler);

  // Vite middleware for development vs production static serve
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Serene server running on http://localhost:${PORT}`);
  });
}

startServer();
