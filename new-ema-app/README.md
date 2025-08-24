# EMA PhotoShare

- `server/` — Express + TypeScript API
- `web/` — Vite + React + TypeScript frontend

## Features
- Register user
- Upload a photo (as **base64 data URI**)
- Set location via **address lookup** or **current GPS** (with reverse geocoding)
- View entries, vote, comment

Data is stored **in memory** (for demo). 

---

## Run the API (Server)
```bash
cd server
npm install
npm run dev    # listens on http://localhost:3000
```

## Run the Web App
```bash
cd web
cp .env.example .env    # set VITE_API_BASE if needed (default: http://localhost:3000/api)
npm install
npm run dev             # open the shown URL
```

## Flow
1. Enter your name and click **Register**.
2. Choose either **Lookup address** or **Use current location**. You’ll see a location label set.
3. Pick a photo file.
4. Click **Submit entry**.
5. Scroll down to **Entries**. You can vote or add comments.

If you run on a different port or host, set `VITE_API_BASE` accordingly, e.g.
```
VITE_API_BASE=http://127.0.0.1:3000/api
```

## Endpoints
- `POST /api/users` `{ userid }`
- `GET /api/photos`
- `GET /api/photos/:id`
- `POST /api/photos` `{ userid, uri (data URI), locationLabel, lat, lon }`
- `POST /api/photos/vote/:id` `{ userid }`
- `POST /api/photos/comment/:id` `{ userid, comment }`

