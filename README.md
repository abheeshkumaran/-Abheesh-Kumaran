# Abheesh Kumaran - Portfolio

Personal portfolio built with a MERN structure: a React (Vite) front end and an Express back end that is ready for MongoDB.

```
client/                React app
  public/              favicon, résumé PDF
  src/data/profile.js  ALL site content - edit this to update the portfolio
  src/components/      page sections
  src/hooks/           scroll helpers
  src/services/api.js  calls to the Express API
server/                Express API
  src/config/db.js     MongoDB connection (optional)
  src/models/          Mongoose models
  src/routes/          API routes
```

## Run locally

```bash
npm run install:all   # first time only
npm run dev           # client on http://localhost:5173, API on http://localhost:5000
```

## Production

```bash
npm run build         # builds client/dist
npm start             # Express serves the API and the built site on one port
```

You can also host `client/dist` alone on any static host (Netlify, Vercel). The contact form then opens the visitor's email app instead of saving to the database.

## Adding the database later

1. Copy `server/.env.example` to `server/.env`.
2. Set `MONGO_URI` to your MongoDB connection string.
3. Restart the server. Contact form messages are now saved in the `messages` collection.

Without `MONGO_URI`, the site works the same and the form falls back to email.
