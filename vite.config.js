import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'seo-file-writer',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url === '/api/write-seo' && req.method === 'POST') {
            let body = '';
            req.on('data', chunk => {
              body += chunk.toString();
            });
            req.on('end', () => {
              try {
                const data = JSON.parse(body);
                // Ensure directories exist
                const publicDir = path.resolve('public');
                if (!fs.existsSync(publicDir)) {
                  fs.mkdirSync(publicDir, { recursive: true });
                }
                
                // Write files
                fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), data.sitemap, 'utf-8');
                fs.writeFileSync(path.join(publicDir, 'robots.txt'), data.robots, 'utf-8');
                
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: true }));
              } catch (err) {
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: err.message }));
              }
            });
          } else {
            next();
          }
        });
      }
    }
  ],
})
