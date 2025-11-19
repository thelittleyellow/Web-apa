# Medical Physics Laboratory Website

A fully functional, production-ready website for the Medical Physics Laboratory at Universitas Hasanuddin. Features a modern, responsive design with glassmorphism effects, gradient themes, and smooth animations.

## 🎨 Design Features

- **Original Public-Domain Safe Design**: No copyrighted assets
- **Modern Aesthetic**: Deep red, navy blue, and purple gradients with soft neon highlights
- **Glassmorphism Effects**: Blurred backgrounds and translucent cards
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Fade-in effects, hover transitions, and interactive elements
- **Custom Fonts**: Space Grotesk for headings, Inter for body text

## 🏗️ Technology Stack

### Frontend
- **React** 19.0.0
- **React Router** 7.5.1 for navigation
- **TailwindCSS** 3.4.17 for styling
- **Shadcn UI** components for consistent design
- **Lucide React** for icons
- **Axios** for API calls
- **Sonner** for toast notifications
- **date-fns** for date formatting

### Backend
- **FastAPI** 0.110.1
- **MongoDB** with Motor (async driver)
- **Pydantic** for data validation
- **Python-dotenv** for environment management

## 📁 Project Structure

```
/app/
├── backend/
│   ├── server.py              # Main FastAPI application
│   ├── requirements.txt       # Python dependencies
│   └── .env                   # Environment variables
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx     # Main layout wrapper
│   │   │   ├── Sidebar.jsx    # Navigation sidebar
│   │   │   └── ui/            # Shadcn UI components
│   │   ├── pages/
│   │   │   ├── Home.jsx       # Landing page
│   │   │   ├── About.jsx      # Lab profile & team
│   │   │   ├── Equipment.jsx  # Equipment catalog
│   │   │   ├── Research.jsx   # Publications
│   │   │   ├── Contact.jsx    # Contact form & map
│   │   │   └── Admin.jsx      # Admin dashboard
│   │   ├── App.js             # Main app component
│   │   ├── App.css            # Global styles
│   │   └── index.js           # Entry point
│   ├── package.json           # Node dependencies
│   └── .env                   # Environment variables
└── README.md                  # This file
```

## 🌟 Features

### 5 Main Pages

#### 1. Home Page (`/`)
- Gradient hero banner with abstract lab-themed design
- Introduction to Medical Physics Laboratory
- Action buttons: "Explore Lab", "View Equipment", "Research"
- Feature cards highlighting expertise areas

#### 2. Laboratory Profile (`/about`)
- Mission and vision statements
- Areas of study (8 key research areas)
- Staff section with horizontal scroll cards
- Staff profiles with photos, positions, and contact info

#### 3. Equipment & Facilities (`/equipment`)
- Left sidebar with categorized equipment list
- Right panel showing detailed equipment information
- High-quality images and specifications
- Interactive selection with smooth transitions

#### 4. Research & Publications (`/research`)
- Interactive filter tags (MRI, CT, IMRT, etc.)
- Publication cards with thumbnails and abstracts
- Dynamic hover animations
- Links to full publications

#### 5. Contact & Schedule (`/contact`)
- Contact form (name, email, message)
- Contact information cards (address, phone, email, hours)
- Weekly lab usage schedule table
- Interactive map (OpenStreetMap embed)
- Form submissions stored in database

#### 6. Admin Dashboard (`/admin`)
- View all contact form submissions
- Statistics (total, weekly, daily)
- Delete submissions
- Real-time refresh capability

## 🚀 Getting Started

### Prerequisites
- Python 3.8+
- Node.js 14+
- MongoDB
- Yarn package manager

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd app
```

2. **Backend Setup**
```bash
cd backend
pip install -r requirements.txt
```

3. **Frontend Setup**
```bash
cd frontend
yarn install
```

### Configuration

#### Backend Environment Variables (`backend/.env`)
```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=medphys_lab
CORS_ORIGINS=*
```

#### Frontend Environment Variables (`frontend/.env`)
```env
REACT_APP_BACKEND_URL=http://localhost:8001
```

### Running Locally

#### Start MongoDB
```bash
mongod
```

#### Start Backend Server
```bash
cd backend
uvicorn server:app --reload --host 0.0.0.0 --port 8001
```

The backend will:
- Start on http://localhost:8001
- Automatically seed the database with mock data on first run
- Provide API documentation at http://localhost:8001/docs

#### Start Frontend Development Server
```bash
cd frontend
yarn start
```

The frontend will open at http://localhost:3000

## 📡 API Endpoints

### Public Endpoints

#### Equipment
- `GET /api/equipment` - List all equipment
- `GET /api/equipment/{id}` - Get equipment details

#### Publications
- `GET /api/publications` - List all publications
- `GET /api/publications?tag={tag}` - Filter by tag

#### Staff
- `GET /api/staff` - List all staff members

#### Contact
- `POST /api/contact` - Submit contact form
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "message": "Your message here"
  }
  ```

#### Schedule
- `GET /api/schedule` - Get lab usage schedule

### Admin Endpoints

- `GET /api/admin/contacts` - List all contact submissions
- `DELETE /api/admin/contacts/{id}` - Delete a submission

## 🗄️ Database Schema

### Equipment Collection
```javascript
{
  id: String,
  name: String,
  category: String,
  description: String,
  specifications: [String],
  image_url: String
}
```

### Publications Collection
```javascript
{
  id: String,
  title: String,
  authors: [String],
  journal: String,
  year: Number,
  abstract: String,
  tags: [String],
  thumbnail: String,
  pdf_url: String
}
```

### Staff Collection
```javascript
{
  id: String,
  name: String,
  position: String,
  bio: String,
  image_url: String,
  email: String
}
```

### Contact Submissions Collection
```javascript
{
  id: String,
  name: String,
  email: String,
  message: String,
  timestamp: DateTime
}
```

### Schedule Collection
```javascript
{
  day: String,
  time_slots: [
    {
      time: String,
      activity: String,
      status: String // "available" or "occupied"
    }
  ]
}
```

## 🏗️ Building for Production

### Frontend Build
```bash
cd frontend
yarn build
```

This creates an optimized production build in the `build/` directory.

### Backend Production

For production deployment, use a production ASGI server:
```bash
uvicorn server:app --host 0.0.0.0 --port 8001 --workers 4
```

## 🌐 Deployment Options

### Option 1: Vercel (Frontend) + Render (Backend)

**Frontend (Vercel)**
1. Connect GitHub repository to Vercel
2. Set build command: `cd frontend && yarn build`
3. Set output directory: `frontend/build`
4. Add environment variable: `REACT_APP_BACKEND_URL`

**Backend (Render)**
1. Create new Web Service on Render
2. Set build command: `pip install -r backend/requirements.txt`
3. Set start command: `uvicorn backend.server:app --host 0.0.0.0 --port $PORT`
4. Add environment variables from `backend/.env`
5. Add MongoDB Atlas connection string

### Option 2: Netlify (Frontend) + Railway (Backend)

**Frontend (Netlify)**
1. Connect repository to Netlify
2. Set build command: `cd frontend && yarn build`
3. Set publish directory: `frontend/build`
4. Configure environment variables

**Backend (Railway)**
1. Create new project on Railway
2. Add MongoDB plugin
3. Deploy backend service
4. Configure environment variables

### Option 3: DigitalOcean/AWS (Full Stack)

Deploy both frontend and backend on a single VPS:
1. Set up Nginx as reverse proxy
2. Configure PM2 for backend process management
3. Serve React build files via Nginx
4. Set up MongoDB locally or use Atlas

## 🔧 Configuration Details

### CORS Configuration
The backend is configured to allow all origins by default. For production, update `CORS_ORIGINS` in `.env`:
```env
CORS_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
```

### Database Seeding
The application automatically seeds the database with mock data on first startup:
- 6 Equipment items
- 6 Publications
- 6 Staff members
- 5 Days of schedule data

To reset the database:
```bash
mongo
use medphys_lab
db.dropDatabase()
```
Restart the backend to re-seed.

## 🎨 Customization

### Colors
Update colors in `frontend/src/App.css` and Tailwind config:
- Primary gradient: `from-purple-600 to-pink-600`
- Background: `#0a0118` (deep navy)
- Glass effect: `rgba(255, 255, 255, 0.03)`

### Fonts
Change fonts in `frontend/src/App.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=Your+Font&display=swap');
```

### Mock Data
Edit mock data in `backend/server.py` in the `seed_database()` function.

## 📱 Responsive Design

- **Desktop**: Full sidebar navigation + wide content area
- **Tablet**: Collapsible sidebar with optimized layout
- **Mobile**: Bottom navigation bar + stacked content

Breakpoints:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

## 🧪 Testing

### Backend Testing
```bash
curl http://localhost:8001/api/equipment
curl http://localhost:8001/api/publications
curl http://localhost:8001/api/staff
curl http://localhost:8001/api/schedule
```

### Contact Form Testing
```bash
curl -X POST http://localhost:8001/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","message":"Hello"}'
```

## 📄 License

This project uses public domain assets and open-source libraries.

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## 📞 Support

For issues or questions:
- Email: medphys.lab@unhas.ac.id
- Location: Universitas Hasanuddin, Makassar, Indonesia

## ✅ Features Checklist

- [x] Public-domain safe design
- [x] 5 main pages (Home, About, Equipment, Research, Contact)
- [x] Admin dashboard
- [x] Contact form with database storage
- [x] Interactive equipment catalog
- [x] Publication filtering system
- [x] Lab schedule display
- [x] Map integration (OpenStreetMap)
- [x] Responsive design
- [x] Smooth animations and transitions
- [x] Glassmorphism effects
- [x] REST API with FastAPI
- [x] MongoDB integration
- [x] Mock data seeding
- [x] CORS configuration
- [x] Error handling
- [x] Input validation
- [x] Production-ready code

## 🚀 Performance

- Lazy image loading
- Optimized bundle size
- Async API calls
- Database indexing
- Efficient state management

## 🔐 Security Notes

For production deployment:
1. Implement authentication for admin dashboard
2. Add rate limiting to API endpoints
3. Use HTTPS
4. Secure MongoDB with authentication
5. Sanitize user inputs
6. Implement CSRF protection
7. Add API key authentication

---

**Built with ❤️ for Universitas Hasanuddin Medical Physics Laboratory**