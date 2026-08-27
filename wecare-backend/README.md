# WeCare Hospitals — Backend API

A Node.js + Express + MongoDB backend for the WeCare Hospitals frontend.

## What this does

- Stores appointment bookings from your booking form in MongoDB
- Serves departments/doctors/services data via API (instead of hardcoded JS)

## 1. Install dependencies

```bash
npm install
```

## 2. Set up MongoDB

**Easiest option (free, no install): MongoDB Atlas**
1. Go to https://www.mongodb.com/cloud/atlas/register and create a free account
2. Create a free "M0" cluster
3. Under "Database Access", create a database user + password
4. Under "Network Access", allow access from anywhere (0.0.0.0/0) for development
5. Click "Connect" → "Drivers" → copy your connection string
   (looks like `mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/`)

**Or, run MongoDB locally** if you have it installed: use
`mongodb://localhost:27017/wecare` as your connection string instead.

## 3. Configure environment variables

```bash
cp .env.example .env
```

Open `.env` and paste your real MongoDB connection string into `MONGO_URI`.

## 4. Seed the database

This loads your services/departments/doctors data into MongoDB (one-time):

```bash
npm run seed
```

## 5. Run the server

```bash
npm run dev
```

You should see:
```
✅ MongoDB connected
🚀 Server running on http://localhost:5000
```

## API Endpoints

| Method | Endpoint             | Description                          |
|--------|-----------------------|---------------------------------------|
| GET    | /api/services          | List all services                    |
| GET    | /api/departments        | List all departments (with doctors) |
| GET    | /api/doctors            | List all doctors (flattened)        |
| GET    | /api/doctors?department=cardiology | Doctors in one department |
| POST   | /api/appointments        | Submit a new booking                |
| GET    | /api/appointments        | List all bookings (for admin)       |

## Testing it

```bash
curl http://localhost:5000/api/services
curl http://localhost:5000/api/departments
```

## Next steps once this works

- Connect your frontend (see the guide provided alongside this project)
- Add authentication for the `/api/appointments` GET route (admin-only)
- Add email/SMS notification when a new appointment is booked
- Deploy: backend → Render/Railway, frontend → Vercel/Netlify, DB → MongoDB Atlas
