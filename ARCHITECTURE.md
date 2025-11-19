# System Architecture

Comprehensive architecture documentation for the Medical Physics Laboratory website.

## 📐 Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                          │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐            │
│  │  Desktop   │  │   Tablet   │  │   Mobile   │            │
│  │  Browser   │  │   Browser  │  │   Browser  │            │
│  └────────────┘  └────────────┘  └────────────┘            │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       │ HTTPS
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                    FRONTEND LAYER                            │
│  ┌────────────────────────────────────────────────────────┐ │
│  │           React Application (Port 3000)                │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐            │ │
│  │  │  Router  │  │   Pages  │  │Components│            │ │
│  │  └──────────┘  └──────────┘  └──────────┘            │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐            │ │
│  │  │  Axios   │  │  State   │  │   UI     │            │ │
│  │  └──────────┘  └──────────┘  └──────────┘            │ │
│  └────────────────────────────────────────────────────────┘ │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       │ REST API
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                    BACKEND LAYER                             │
│  ┌────────────────────────────────────────────────────────┐ │
│  │         FastAPI Application (Port 8001)                │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐            │ │
│  │  │   API    │  │  Models  │  │  CORS    │            │ │
│  │  │ Endpoints│  │(Pydantic)│  │Middleware│            │ │
│  │  └──────────┘  └──────────┘  └──────────┘            │ │
│  │  ┌──────────┐  ┌──────────┐                          │ │
│  │  │Validation│  │  Error   │                          │ │
│  │  │          │  │ Handling │                          │ │
│  │  └──────────┘  └──────────┘                          │ │
│  └────────────────────────────────────────────────────────┘ │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       │ Motor (Async Driver)
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                   DATABASE LAYER                             │
│  ┌────────────────────────────────────────────────────────┐ │
│  │          MongoDB (Port 27017)                          │ │
│  │  ┌──────────────┐  ┌──────────────┐                  │ │
│  │  │  Collections │  │   Indexes    │                  │ │
│  │  └──────────────┘  └──────────────┘                  │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

## 🏗️ Component Architecture

### Frontend Architecture

```
src/
├── components/
│   ├── Layout.jsx          # Main layout wrapper
│   ├── Sidebar.jsx         # Navigation component
│   └── ui/                 # Reusable UI components
│       ├── button.jsx
│       ├── input.jsx
│       ├── textarea.jsx
│       └── ...
├── pages/
│   ├── Home.jsx            # Landing page
│   ├── About.jsx           # Profile & team
│   ├── Equipment.jsx       # Equipment catalog
│   ├── Research.jsx        # Publications
│   ├── Contact.jsx         # Contact & schedule
│   └── Admin.jsx           # Admin dashboard
├── App.js                  # Root component
├── App.css                 # Global styles
└── index.js                # Entry point
```

#### Component Hierarchy

```
App
├── BrowserRouter
│   ├── Layout
│   │   ├── Sidebar (persistent)
│   │   └── Outlet (dynamic content)
│   │       ├── Home
│   │       ├── About
│   │       ├── Equipment
│   │       ├── Research
│   │       ├── Contact
│   │       └── Admin
│   └── Toaster (global notifications)
```

### Backend Architecture

```python
server.py
├── FastAPI App Instance
├── APIRouter (/api prefix)
├── MongoDB Client (Motor)
├── Pydantic Models
│   ├── Equipment
│   ├── Publication
│   ├── Staff
│   ├── ContactSubmission
│   └── LabSchedule
├── API Endpoints
│   ├── Public Routes
│   │   ├── GET /api/equipment
│   │   ├── GET /api/publications
│   │   ├── GET /api/staff
│   │   ├── POST /api/contact
│   │   └── GET /api/schedule
│   └── Admin Routes
│       ├── GET /api/admin/contacts
│       └── DELETE /api/admin/contacts/{id}
├── Middleware
│   └── CORS
├── Event Handlers
│   ├── startup (seed database)
│   └── shutdown (close connections)
└── Error Handling
```

## 🔄 Data Flow

### Request Flow

```
1. User Action
   ↓
2. React Component Event Handler
   ↓
3. Axios HTTP Request
   ↓
4. Backend API Endpoint
   ↓
5. Pydantic Validation
   ↓
6. MongoDB Query (via Motor)
   ↓
7. Data Retrieval/Modification
   ↓
8. Response Serialization
   ↓
9. HTTP Response
   ↓
10. Component State Update
   ↓
11. UI Re-render
```

### Example: Contact Form Submission

```
User fills form
     ↓
Contact.jsx handleSubmit()
     ↓
axios.post('/api/contact', formData)
     ↓
Backend: POST /api/contact
     ↓
Validate with ContactSubmissionCreate model
     ↓
Create ContactSubmission object
     ↓
Insert into MongoDB contact_submissions collection
     ↓
Return ContactSubmission response
     ↓
Frontend updates state
     ↓
Display success toast
     ↓
Clear form
```

## 💾 Database Schema

### Collections

#### equipment
```javascript
{
  _id: ObjectId,
  id: "uuid-string",
  name: "Linear Accelerator (LINAC)",
  category: "Radiation Therapy",
  description: "...",
  specifications: ["spec1", "spec2"],
  image_url: "https://..."
}
```

#### publications
```javascript
{
  _id: ObjectId,
  id: "uuid-string",
  title: "Research Title",
  authors: ["Author 1", "Author 2"],
  journal: "Journal Name",
  year: 2024,
  abstract: "...",
  tags: ["tag1", "tag2"],
  thumbnail: "https://...",
  pdf_url: "https://..."
}
```

#### staff
```javascript
{
  _id: ObjectId,
  id: "uuid-string",
  name: "Dr. Name",
  position: "Position",
  bio: "...",
  image_url: "https://...",
  email: "email@unhas.ac.id"
}
```

#### contact_submissions
```javascript
{
  _id: ObjectId,
  id: "uuid-string",
  name: "User Name",
  email: "user@example.com",
  message: "...",
  timestamp: "2024-01-19T12:00:00.000Z"
}
```

#### schedule
```javascript
{
  _id: ObjectId,
  day: "Monday",
  time_slots: [
    {
      time: "08:00 - 10:00",
      activity: "LINAC QA",
      status: "occupied"
    }
  ]
}
```

### Indexes (Recommended for Production)

```javascript
// equipment
db.equipment.createIndex({ "category": 1 })
db.equipment.createIndex({ "id": 1 }, { unique: true })

// publications
db.publications.createIndex({ "tags": 1 })
db.publications.createIndex({ "year": -1 })
db.publications.createIndex({ "id": 1 }, { unique: true })

// contact_submissions
db.contact_submissions.createIndex({ "timestamp": -1 })
db.contact_submissions.createIndex({ "id": 1 }, { unique: true })

// staff
db.staff.createIndex({ "id": 1 }, { unique: true })
```

## 🔌 API Design

### RESTful Principles

- **Resource-based URLs**: `/api/equipment`, `/api/publications`
- **HTTP Methods**: GET, POST, DELETE
- **Status Codes**: 200 (OK), 201 (Created), 404 (Not Found), 500 (Error)
- **JSON Responses**: All responses in JSON format
- **CORS Enabled**: Cross-origin requests allowed

### Response Format

#### Success Response
```json
{
  "id": "uuid",
  "name": "Equipment Name",
  "category": "Category",
  ...
}
```

#### Error Response
```json
{
  "detail": "Error message"
}
```

### Pagination (Not Yet Implemented)

For future scaling:
```python
@api_router.get("/publications")
async def get_publications(
    skip: int = 0,
    limit: int = 10,
    tag: Optional[str] = None
):
    # Implement pagination
    pass
```

## 🎨 Frontend State Management

### State Types

1. **Component State** (useState)
   - Form inputs
   - UI toggles
   - Loading states

2. **Derived State**
   - Filtered data
   - Computed values

3. **Server State**
   - API response data
   - Cached in component state

### Data Fetching Pattern

```javascript
const [data, setData] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  fetchData();
}, []);

const fetchData = async () => {
  try {
    const response = await axios.get(`${API}/endpoint`);
    setData(response.data);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};
```

## 🔐 Security Architecture

### Current Implementation

1. **CORS Protection**: Configurable origins
2. **Input Validation**: Pydantic models
3. **Email Validation**: Built-in EmailStr type
4. **MongoDB Injection**: Prevented by Motor driver

### Recommended Additions

```python
# Rate Limiting
from slowapi import Limiter

# Authentication
from fastapi.security import HTTPBearer

# Input Sanitization
import bleach

# Environment Secrets
from cryptography.fernet import Fernet
```

## 📊 Performance Considerations

### Frontend Optimization

1. **Code Splitting**: React.lazy() for route-based splitting
2. **Image Optimization**: WebP format, lazy loading
3. **Bundle Size**: Tree shaking, minification
4. **Caching**: Browser caching headers

### Backend Optimization

1. **Async Operations**: Motor async driver
2. **Connection Pooling**: MongoDB connection pool
3. **Response Compression**: Gzip middleware
4. **Query Optimization**: Proper indexes

### Database Optimization

1. **Indexing**: Create indexes on frequently queried fields
2. **Projection**: Only fetch required fields
3. **Aggregation**: Use aggregation pipeline for complex queries
4. **Sharding**: For very large datasets (future)

## 🧪 Testing Strategy

### Backend Testing

```python
# pytest
import pytest
from fastapi.testclient import TestClient
from server import app

client = TestClient(app)

def test_get_equipment():
    response = client.get("/api/equipment")
    assert response.status_code == 200
    assert len(response.json()) > 0
```

### Frontend Testing

```javascript
// React Testing Library
import { render, screen } from '@testing-library/react';
import Home from './pages/Home';

test('renders homepage', () => {
  render(<Home />);
  const heading = screen.getByTestId('hero-title');
  expect(heading).toBeInTheDocument();
});
```

## 📈 Scalability

### Horizontal Scaling

```
        Load Balancer
             |
    ┌────────┼────────┐
    │        │        │
  Server   Server  Server
    │        │        │
    └────────┼────────┘
             |
        MongoDB Cluster
```

### Vertical Scaling

- Increase server resources (CPU, RAM)
- Optimize database queries
- Implement caching (Redis)

## 🔄 CI/CD Pipeline (Recommended)

```yaml
# .github/workflows/deploy.yml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Vercel
        run: vercel --prod

  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Render
        run: render deploy
```

## 📚 Technology Stack Summary

### Frontend
- **Framework**: React 19.0.0
- **Routing**: React Router 7.5.1
- **Styling**: TailwindCSS 3.4.17
- **UI Components**: Shadcn UI
- **HTTP Client**: Axios 1.8.4
- **Icons**: Lucide React
- **Notifications**: Sonner
- **Date Handling**: date-fns

### Backend
- **Framework**: FastAPI 0.110.1
- **Server**: Uvicorn 0.25.0
- **Database**: MongoDB 6.0+
- **ODM**: Motor 3.3.1 (async)
- **Validation**: Pydantic 2.6.4
- **Environment**: Python-dotenv

### Development Tools
- **Package Manager**: Yarn 1.22.22
- **Python Version**: 3.8+
- **Node Version**: 14+

---

**Architecture designed for scalability, maintainability, and performance.**