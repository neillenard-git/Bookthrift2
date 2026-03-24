import express from "express";
import { createServer as createViteServer } from "vite";
import Amadeus from "amadeus";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Amadeus lazily
  let amadeusClient: any = null;

  function getAmadeus() {
    if (!amadeusClient) {
      const clientId = process.env.AMADEUS_CLIENT_ID;
      const clientSecret = process.env.AMADEUS_CLIENT_SECRET;
      if (!clientId || !clientSecret) {
        throw new Error("AMADEUS_CLIENT_ID and AMADEUS_CLIENT_SECRET environment variables are required.");
      }
      amadeusClient = new Amadeus({
        clientId: clientId,
        clientSecret: clientSecret,
      });
    }
    return amadeusClient;
  }

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Search for airports/cities
  app.get("/api/locations", async (req, res) => {
    try {
      const { keyword } = req.query;
      if (!keyword || typeof keyword !== "string" || keyword.trim() === "" || keyword === "null") {
        return res.status(400).json({ error: "A valid keyword is required" });
      }

      const amadeus = getAmadeus();
      const response = await amadeus.referenceData.locations.get({
        keyword: keyword.trim(),
        subType: 'AIRPORT,CITY',
      });

      res.json(response.data);
    } catch (error: any) {
      console.error("Amadeus API Error (Locations):", JSON.stringify(error, null, 2));
      const errorMessage = error.result?.errors?.[0]?.detail || error.message || "Failed to fetch locations";
      res.status(error.response?.statusCode || 500).json({ error: errorMessage });
    }
  });

  // Search for flights
  app.get("/api/flights", async (req, res) => {
    try {
      const { originLocationCode, destinationLocationCode, departureDate, returnDate, adults, children, infants, travelClass, currencyCode } = req.query;

      if (!originLocationCode || !destinationLocationCode || !departureDate || !adults) {
        return res.status(400).json({ error: "Missing required parameters" });
      }

      const amadeus = getAmadeus();
      const params: any = {
        originLocationCode,
        destinationLocationCode,
        departureDate,
        adults,
        max: 20, // Limit results
      };
      
      if (children) params.children = children;
      if (infants) params.infants = infants;
      if (travelClass) params.travelClass = travelClass;
      
      if (returnDate) {
        params.returnDate = returnDate;
      }

      if (currencyCode) {
        params.currencyCode = currencyCode;
      }

      const response = await amadeus.shopping.flightOffersSearch.get(params);

      res.json(response.result);
    } catch (error: any) {
      console.error("Amadeus API Error (Flights):", JSON.stringify(error, null, 2));
      const errorMessage = error.result?.errors?.[0]?.detail || error.message || "Failed to fetch flights";
      res.status(error.response?.statusCode || 500).json({ error: errorMessage });
    }
  });

  // Google OAuth URL Endpoint
  app.get("/api/auth/google/url", (req, res) => {
    const redirectUri = `${req.protocol}://${req.get('host')}/auth/callback`;
    const params = new URLSearchParams({
      client_id: process.env.GOOGLE_CLIENT_ID || '',
      redirect_uri: redirectUri,
      response_type: 'code',
      scope: 'openid email profile',
      access_type: 'offline',
      prompt: 'consent'
    });
    
    const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?${params}`;
    res.json({ url: authUrl });
  });

  // Google OAuth Callback Handler
  app.get(['/auth/callback', '/auth/callback/'], async (req, res) => {
    const { code } = req.query;
    
    if (!code) {
      return res.status(400).send('No code provided');
    }

    try {
      const redirectUri = `${req.protocol}://${req.get('host')}/auth/callback`;
      
      // Exchange code for tokens
      const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          code: code as string,
          client_id: process.env.GOOGLE_CLIENT_ID || '',
          client_secret: process.env.GOOGLE_CLIENT_SECRET || '',
          redirect_uri: redirectUri,
          grant_type: 'authorization_code',
        }),
      });

      const tokenData = await tokenResponse.json();
      
      if (tokenData.error) {
        throw new Error(tokenData.error_description || tokenData.error);
      }

      // Get user info
      const userInfoResponse = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
        headers: {
          Authorization: `Bearer ${tokenData.access_token}`,
        },
      });

      const userData = await userInfoResponse.json();

      // Send success message to parent window and close popup
      res.send(`
        <html>
          <body>
            <script>
              if (window.opener) {
                window.opener.postMessage({ 
                  type: 'OAUTH_AUTH_SUCCESS',
                  user: {
                    email: '${userData.email}',
                    name: '${userData.name}',
                    picture: '${userData.picture}',
                    role: 'personal'
                  }
                }, '*');
                window.close();
              } else {
                window.location.href = '/';
              }
            </script>
            <p>Authentication successful. This window should close automatically.</p>
          </body>
        </html>
      `);
    } catch (error) {
      console.error('OAuth error:', error);
      res.status(500).send('Authentication failed');
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
