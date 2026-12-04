# Coy Discover Backend (JSON persistence)

This backend uses Express and Node.js built-in file-system APIs. It avoids native C++ database modules, so it does not require Visual Studio C++ Build Tools.

## Run
```bash
npm install
npm run dev
```
The server runs at http://localhost:5000. On first startup it creates `data/store.json` and seeds 30 profiles.

## API
- `GET /api/health`
- `GET /api/feed`
- `POST /api/swipe` with `{ "profileId": 1, "action": "like" }` or `"pass"`
- `GET /api/matches`

The JSON store keeps profiles, private incoming likes, swipes, and matches. The API deliberately excludes the incoming-likes collection from responses.

## Reset
Stop the server and delete `data/store.json`. Restart the server to regenerate the demo data.
