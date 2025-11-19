# Quick Start Guide

## \ud83d\ude80 Get Started in 3 Minutes

### 1. Start MongoDB
```bash
mongod
```

### 2. Start Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn server:app --reload --host 0.0.0.0 --port 8001
```

Backend will be available at: http://localhost:8001
API Documentation: http://localhost:8001/docs

### 3. Start Frontend
```bash
cd frontend
yarn install
yarn start
```

Frontend will open at: http://localhost:3000

## \ud83c\udf1f Features

### Pages
- **Home** (`/`) - Hero banner with lab introduction
- **About** (`/about`) - Mission, vision, research areas, team
- **Equipment** (`/equipment`) - Interactive equipment catalog
- **Research** (`/research`) - Publications with filters
- **Contact** (`/contact`) - Form, schedule, map
- **Admin** (`/admin`) - Contact submissions dashboard

### API Endpoints
```bash
# Public
GET  /api/equipment
GET  /api/equipment/{id}
GET  /api/publications
GET  /api/staff
GET  /api/schedule
POST /api/contact

# Admin
GET    /api/admin/contacts
DELETE /api/admin/contacts/{id}
```

## \ud83e\uddea Quick Test

### Test Backend
```bash
curl http://localhost:8001/api/equipment
```

### Test Contact Form
```bash
curl -X POST http://localhost:8001/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","message":"Hello"}'
```

## \ud83d\udcca Database

### View Collections
```bash
mongo
use test_database
show collections
db.equipment.find().pretty()
db.publications.find().pretty()
db.staff.find().pretty()
```

### Reset Database
```bash
mongo
use test_database
db.dropDatabase()
```
Then restart backend to re-seed.

## \ud83c\udfa8 Design System

**Colors:**
- Primary: Purple (#9333ea) to Pink (#db2777) gradient
- Background: Deep navy (#0a0118)
- Text: White with opacity variations

**Fonts:**
- Headings: Space Grotesk
- Body: Inter

**Effects:**
- Glassmorphism cards
- Smooth transitions
- Neon glow on active elements

## \ud83d\udce6 Mock Data Included

- **6 Equipment items**: LINAC, CT Simulator, MRI, Dosimetry, Brachytherapy, Monte Carlo
- **6 Publications**: Various research papers with tags
- **6 Staff members**: Director, physicists, researchers
- **5 Days schedule**: Monday-Friday lab usage

## \ud83d\udd27 Troubleshooting

### Backend won't start
```bash
# Check MongoDB is running
systemctl status mongod

# Check port 8001 is available
lsof -i :8001
```

### Frontend won't start
```bash
# Clear cache and reinstall
rm -rf node_modules
yarn install
```

### CORS errors
Check `CORS_ORIGINS` in `backend/.env` and `REACT_APP_BACKEND_URL` in `frontend/.env`

## \ud83d\udcdd Environment Variables

### Backend (.env)
```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=test_database
CORS_ORIGINS=*
```

### Frontend (.env)
```env
REACT_APP_BACKEND_URL=http://localhost:8001
```

## \u2705 Health Check

```bash
# Backend
curl http://localhost:8001/api/

# Frontend
curl http://localhost:3000

# Database
mongo --eval "db.version()"
```

## \ud83d\udcda Documentation

- **README.md** - Complete project overview
- **ARCHITECTURE.md** - System design and architecture
- **DEPLOYMENT.md** - Deployment instructions

---

**Need help? Check the full README.md for detailed information.**
