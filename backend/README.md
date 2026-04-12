# Campus Portal — Backend

Express + Supabase API server.

## Setup
```bash
npm install
cp .env.example .env
# Fill in your Supabase credentials in .env
```

## Run
```bash
npm run dev       # development with ts-node
npm run build     # compile TypeScript
npm start         # run compiled JS
```

## Database
Run SQL files in `supabase/migrations/` via Supabase dashboard SQL editor in order.

## Endpoints
- `GET  /health`
- `POST /api/auth/signin`
- `POST /api/auth/signout`
- `GET  /api/enrollment/offerings?schoolYear=&term=`
- `POST /api/enrollment/submit`
- `GET  /api/enrollment/status/:studentId?schoolYear=&term=`
