# Campus Portal App

This project is split into two independent parts: **frontend** and **backend**.

---

## Project Structure

```
campus-portal-app/
├── frontend/   ← Expo React Native app
└── backend/    ← Express + Supabase API server
```

---

## Frontend

The Expo mobile app. Can run with mock data (no database) or connected to the real backend.

### Install dependencies
```bash
cd frontend
npm install
```

### Run with mock data (no database needed)
```bash
cp .env.example .env
# .env already has EXPO_PUBLIC_USE_MOCK=true
npx expo start
```

### Run with real backend
```bash
cp .env.example .env
# Edit .env:
#   EXPO_PUBLIC_USE_MOCK=false
#   EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
#   EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
npx expo start
```

### Run on specific platform
```bash
npx expo start --android
npx expo start --ios
npx expo start --web
```

---

## Backend

Express server that connects to Supabase. Start this when you want the frontend to use real data.

### Install dependencies
```bash
cd backend
npm install
```

### Setup environment
```bash
cp .env.example .env
# Fill in your Supabase credentials:
#   SUPABASE_URL=https://your-project.supabase.co
#   SUPABASE_ANON_KEY=your-anon-key
#   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
#   PORT=3000
```

### Run in development
```bash
npm run dev
```

Server starts at `http://localhost:3000`

### Available endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| POST | `/api/auth/signin` | Sign in |
| POST | `/api/auth/signout` | Sign out |
| GET | `/api/enrollment/offerings` | Get subject offerings |
| POST | `/api/enrollment/submit` | Submit enrollment |
| GET | `/api/enrollment/status/:studentId` | Get enrollment status |

### Database migrations
Run the SQL files in `backend/supabase/migrations/` in order via the Supabase dashboard SQL editor.

---

## Running Both Together

Open two terminals:

**Terminal 1 — Backend**
```bash
cd backend
npm run dev
```

**Terminal 2 — Frontend**
```bash
cd frontend
# Make sure .env has EXPO_PUBLIC_USE_MOCK=false
npx expo start
```
