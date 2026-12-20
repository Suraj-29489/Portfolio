import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { generateYamadaReply } from './api/chat.js';

function yamadaApiMiddleware(apiKey) {
  return {
    name: 'yamada-api-middleware',
    configureServer(server) {
      server.middlewares.use('/api/chat', (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Method not allowed' }));
          return;
        }

        let raw = '';
        req.on('data', (chunk) => {
          raw += chunk;
        });
        req.on('end', async () => {
          res.setHeader('Content-Type', 'application/json');
          try {
            const parsed = JSON.parse(raw || '{}');
            const reply = await generateYamadaReply(parsed.messages, apiKey);
            res.statusCode = 200;
            res.end(JSON.stringify({ reply }));
          } catch (err) {
            const status =
              err?.status && err.status >= 400 && err.status < 600 ? err.status : 500;
            res.statusCode = status;
            res.end(
              JSON.stringify({
                error: err?.message || 'Something went wrong while contacting Yamada AI.',
              })
            );
          }
        });
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), tailwindcss(), yamadaApiMiddleware(env.GEMINI_API_KEY)],
    server: {
      port: 1000,
      host: true,
    },
    preview: {
      port: 1000,
    },
  };
});
