import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;

  // Mock OAuth endpoints for demonstration (requires real Client IDs to be configured)
  
  app.get('/api/auth/url', (req, res) => {
    const provider = req.query.provider as string;
    const clientId = req.query.clientId as string;
    const redirectUri = `${req.protocol}://${req.get('host')}/auth/callback`;
    
    let authUrl = '';
    
    if (provider === 'facebook') {
      const params = new URLSearchParams({
        client_id: clientId || process.env.FACEBOOK_CLIENT_ID || 'FACEBOOK_CLIENT_ID',
        redirect_uri: redirectUri,
        state: 'facebook',
        response_type: 'code',
        scope: 'ads_management,ads_read',
      });
      authUrl = `https://www.facebook.com/v18.0/dialog/oauth?${params}`;
    } else if (provider === 'linkedin') {
      const params = new URLSearchParams({
        response_type: 'code',
        client_id: clientId || process.env.LINKEDIN_CLIENT_ID || 'LINKEDIN_CLIENT_ID',
        redirect_uri: redirectUri,
        state: 'linkedin',
        scope: 'r_ads r_ads_reporting',
      });
      authUrl = `https://www.linkedin.com/oauth/v2/authorization?${params}`;
    } else if (provider === 'google') {
      const params = new URLSearchParams({
        client_id: clientId || process.env.GOOGLE_CLIENT_ID || 'GOOGLE_CLIENT_ID',
        redirect_uri: redirectUri,
        response_type: 'code',
        scope: 'https://www.googleapis.com/auth/adwords',
        access_type: 'offline',
        state: 'google'
      });
      authUrl = `https://accounts.google.com/o/oauth2/v2/auth?${params}`;
    } else {
      return res.status(400).json({ error: 'Unsupported provider' });
    }

    res.json({ url: authUrl });
  });

  app.get(['/auth/callback', '/auth/callback/'], async (req, res) => {
    const { code, state } = req.query;
    
    // In a real app, you would exchange the code for access tokens here.
    // We mock the success callback for demonstration purposes.

    res.send(`
      <html>
        <body>
          <script>
            if (window.opener) {
              window.opener.postMessage({ type: 'OAUTH_AUTH_SUCCESS', provider: '${state}' }, '*');
              window.close();
            } else {
              window.location.href = '/';
            }
          </script>
          <p>Authentication successful. This window should close automatically.</p>
        </body>
      </html>
    `);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
