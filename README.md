# CINEMA 3D MALAYSIA (frontend prototype)
1. Extract the ZIP  2. Open the folder in VS Code  3. Terminal: `npm install`  4. `npm run dev`  5. Open the shown local URL.
Frontend only, sample data, no backend or real payments.

## Real posters, trailers and descriptions (TMDB)
1. Create a free account at https://www.themoviedb.org and request an API key (Settings > API).
2. Copy `.env.example` to `.env` and paste the key after `VITE_TMDB_API_KEY=`.
3. Restart `npm run dev`. Posters, synopses, cast, runtime and YouTube trailers load automatically.
Without a key the site still works, using generated placeholder posters and a demo trailer player.
