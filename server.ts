import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { handleInnovaAiChat } from './src/lib/innovaAiServer.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT ?? 3000);
const isProduction = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();

  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  app.post('/api/ai/chat', async (req, res) => {
    const forwarded = req.headers['x-forwarded-for'];
    const clientIp =
      (typeof forwarded === 'string' ? forwarded.split(',')[0]?.trim() : undefined) ??
      req.ip ??
      'local-client';

    const result = await handleInnovaAiChat({
      rawBody: req.body,
      clientIp,
      apiKey: process.env.GEMINI_API_KEY,
    });

    res.setHeader('Cache-Control', 'no-store');
    res.status(result.status).json(result.body);
  });

  app.all('/api/ai/chat', (_req, res) => {
    res.status(405).json({
      ok: false,
      errorCode: 'INVALID_INPUT',
      errorMessage: 'Method not allowed. Use POST /api/ai/chat.',
    });
  });

  // Handle malformed JSON errors cleanly
  app.use(
    (
      err: unknown,
      _req: express.Request,
      res: express.Response,
      next: express.NextFunction
    ) => {
      if (err && typeof err === 'object' && 'type' in err) {
        res.status(400).json({
          ok: false,
          errorCode: 'INVALID_INPUT',
          errorMessage: 'Request body must be valid JSON.',
        });
        return;
      }
      next(err);
    }
  );

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`INNOVA KIDS server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
