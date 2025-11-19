from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class Equipment(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    category: str
    description: str
    specifications: List[str]
    image_url: str

class Publication(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    authors: List[str]
    journal: str
    year: int
    abstract: str
    tags: List[str]
    thumbnail: str
    pdf_url: Optional[str] = None

class Staff(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    position: str
    bio: str
    image_url: str
    email: str

class ContactSubmission(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    message: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactSubmissionCreate(BaseModel):
    name: str
    email: EmailStr
    message: str

class LabSchedule(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    day: str
    time_slots: List[dict]


# Equipment Endpoints
@api_router.get("/equipment", response_model=List[Equipment])
async def get_equipment():
    equipment_list = await db.equipment.find({}, {"_id": 0}).to_list(1000)
    return equipment_list

@api_router.get("/equipment/{equipment_id}", response_model=Equipment)
async def get_equipment_detail(equipment_id: str):
    equipment = await db.equipment.find_one({"id": equipment_id}, {"_id": 0})
    if not equipment:
        raise HTTPException(status_code=404, detail="Equipment not found")
    return equipment

# Publications Endpoints
@api_router.get("/publications", response_model=List[Publication])
async def get_publications(tag: Optional[str] = None):
    query = {}
    if tag:
        query["tags"] = tag
    publications = await db.publications.find(query, {"_id": 0}).to_list(1000)
    return publications

# Staff Endpoints
@api_router.get("/staff", response_model=List[Staff])
async def get_staff():
    staff_list = await db.staff.find({}, {"_id": 0}).to_list(1000)
    return staff_list

# Contact Form Endpoint
@api_router.post("/contact", response_model=ContactSubmission)
async def submit_contact(input: ContactSubmissionCreate):
    contact_dict = input.model_dump()
    contact_obj = ContactSubmission(**contact_dict)
    
    doc = contact_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    await db.contact_submissions.insert_one(doc)
    return contact_obj

# Schedule Endpoint
@api_router.get("/schedule", response_model=List[LabSchedule])
async def get_schedule():
    schedule = await db.schedule.find({}, {"_id": 0}).to_list(7)
    return schedule

# Admin Endpoints
@api_router.get("/admin/contacts", response_model=List[ContactSubmission])
async def get_contact_submissions():
    contacts = await db.contact_submissions.find({}, {"_id": 0}).sort("timestamp", -1).to_list(1000)
    
    for contact in contacts:
        if isinstance(contact['timestamp'], str):
            contact['timestamp'] = datetime.fromisoformat(contact['timestamp'])
    
    return contacts

@api_router.delete("/admin/contacts/{contact_id}")
async def delete_contact_submission(contact_id: str):
    result = await db.contact_submissions.delete_one({"id": contact_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Contact submission not found")
    return {"message": "Contact submission deleted successfully"}

# Root endpoint
@api_router.get("/")
async def root():
    return {"message": "Medical Physics Laboratory API"}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

# Seed data on startup
@app.on_event("startup")
async def seed_database():
    # Check if data already exists
    equipment_count = await db.equipment.count_documents({})
    if equipment_count > 0:
        logger.info("Database already seeded")
        return
    
    logger.info("Seeding database...")
    
    # Seed Equipment
    equipment_data = [
        {
            "id": str(uuid.uuid4()),
            "name": "Linear Accelerator (LINAC)",
            "category": "Radiation Therapy",
            "description": "High-energy linear accelerator for external beam radiation therapy. Delivers precise radiation doses for cancer treatment.",
            "specifications": ["Energy Range: 6-18 MV", "Dose Rate: 600 MU/min", "Multileaf Collimator: 120 leaves", "IGRT Capable"],
            "image_url": "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?w=800&h=600&fit=crop"
        },
        {
            "id": str(uuid.uuid4()),
            "name": "CT Simulator",
            "category": "Imaging",
            "description": "Specialized CT scanner for radiation therapy planning and dose calculation.",
            "specifications": ["Slice Thickness: 0.625mm - 10mm", "Bore Size: 85cm", "Flat Treatment Couch", "4D Imaging Capable"],
            "image_url": "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&h=600&fit=crop"
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Dosimetry System",
            "category": "Quality Assurance",
            "description": "Comprehensive dosimetry equipment for treatment verification and quality assurance.",
            "specifications": ["Ion Chamber Array", "Film Digitizer", "Phantom Sets", "EPID Analysis Software"],
            "image_url": "https://images.unsplash.com/photo-1582719471137-c3967ffb1c42?w=800&h=600&fit=crop"
        },
        {
            "id": str(uuid.uuid4()),
            "name": "MRI Scanner 3T",
            "category": "Imaging",
            "description": "High-field MRI system for advanced diagnostic imaging and research applications.",
            "specifications": ["Field Strength: 3 Tesla", "Gradient: 45 mT/m", "Channels: 32", "MR Spectroscopy"],
            "image_url": "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&h=600&fit=crop"
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Brachytherapy Unit",
            "category": "Radiation Therapy",
            "description": "High dose rate brachytherapy system for internal radiation therapy treatments.",
            "specifications": ["Ir-192 Source", "Remote Afterloading", "Multi-catheter Capable", "Treatment Planning Integration"],
            "image_url": "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=800&h=600&fit=crop"
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Monte Carlo Workstation",
            "category": "Computational",
            "description": "High-performance computing system for Monte Carlo radiation transport simulations.",
            "specifications": ["GEANT4 Framework", "EGSnrc Suite", "GPU Acceleration", "64 Core Processor"],
            "image_url": "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800&h=600&fit=crop"
        }
    ]
    
    # Seed Publications
    publications_data = [
        {
            "id": str(uuid.uuid4()),
            "title": "Dosimetric Accuracy of IMRT in Head and Neck Cancer Treatment",
            "authors": ["Dr. Ahmad Rahman", "Dr. Siti Nurhaliza", "Prof. Ibrahim Hassan"],
            "journal": "International Journal of Radiation Oncology",
            "year": 2024,
            "abstract": "This study evaluates the dosimetric accuracy of intensity-modulated radiation therapy (IMRT) plans for head and neck cancer patients. Results demonstrate improved target coverage while reducing dose to critical structures.",
            "tags": ["IMRT", "Dosimetry", "Head and Neck"],
            "thumbnail": "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=300&fit=crop",
            "pdf_url": "#"
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Monte Carlo Simulation of Photon Beam in Water Phantom",
            "authors": ["Dr. Fatimah Zahra", "Dr. Muhammad Yusuf"],
            "journal": "Medical Physics",
            "year": 2024,
            "abstract": "A comprehensive Monte Carlo study investigating photon beam characteristics in water phantom using GEANT4 toolkit. Validation against experimental measurements shows excellent agreement.",
            "tags": ["Monte Carlo", "Simulation", "Dosimetry"],
            "thumbnail": "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=300&fit=crop",
            "pdf_url": "#"
        },
        {
            "id": str(uuid.uuid4()),
            "title": "MRI-Based Radiotherapy Planning: Challenges and Solutions",
            "authors": ["Prof. Nurul Izzah", "Dr. Hassan Ali", "Dr. Amira Safiya"],
            "journal": "Physics in Medicine & Biology",
            "year": 2023,
            "abstract": "Exploration of MRI-based treatment planning advantages and challenges. Novel approaches to electron density mapping and geometric distortion correction are presented.",
            "tags": ["MRI", "Treatment Planning", "Imaging"],
            "thumbnail": "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop",
            "pdf_url": "#"
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Quality Assurance Protocols for VMAT Delivery",
            "authors": ["Dr. Karim Abdullah", "Dr. Zahra Mahmoud"],
            "journal": "Journal of Applied Clinical Medical Physics",
            "year": 2023,
            "abstract": "Development and validation of comprehensive quality assurance protocols for volumetric modulated arc therapy (VMAT). Implementation guidelines and tolerance levels are discussed.",
            "tags": ["VMAT", "Quality Assurance", "Radiotherapy"],
            "thumbnail": "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=400&h=300&fit=crop",
            "pdf_url": "#"
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Radiobiological Modeling in Treatment Planning Systems",
            "authors": ["Prof. Ibrahim Hassan", "Dr. Nur Aini"],
            "journal": "Radiotherapy and Oncology",
            "year": 2023,
            "abstract": "Integration of radiobiological models into modern treatment planning systems. Analysis of TCP and NTCP predictions for various treatment modalities.",
            "tags": ["Radiobiology", "Treatment Planning", "Modeling"],
            "thumbnail": "https://images.unsplash.com/photo-1551076805-e1869033e561?w=400&h=300&fit=crop",
            "pdf_url": "#"
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Machine Learning in Radiation Oncology: A Review",
            "authors": ["Dr. Sofia Rahman", "Dr. Ahmad Faisal", "Prof. Nurul Izzah"],
            "journal": "Artificial Intelligence in Medicine",
            "year": 2024,
            "abstract": "Comprehensive review of machine learning applications in radiation oncology, including auto-segmentation, dose prediction, and outcome modeling.",
            "tags": ["Machine Learning", "AI", "Radiotherapy"],
            "thumbnail": "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop",
            "pdf_url": "#"
        }
    ]
    
    # Seed Staff
    staff_data = [
        {
            "id": str(uuid.uuid4()),
            "name": "Prof. Dr. Ibrahim Hassan",
            "position": "Laboratory Director & Professor of Medical Physics",
            "bio": "Leading expert in radiation dosimetry and treatment planning with over 20 years of experience. Research focuses on advanced radiotherapy techniques and quality assurance.",
            "image_url": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
            "email": "ibrahim.hassan@unhas.ac.id"
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Dr. Nurul Izzah",
            "position": "Senior Medical Physicist",
            "bio": "Specializes in MRI physics and image-guided radiation therapy. Certified by ABR with expertise in multimodality imaging integration.",
            "image_url": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
            "email": "nurul.izzah@unhas.ac.id"
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Dr. Ahmad Rahman",
            "position": "Clinical Medical Physicist",
            "bio": "Expert in IMRT and VMAT techniques. Research interests include adaptive radiotherapy and Monte Carlo simulations for treatment planning.",
            "image_url": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
            "email": "ahmad.rahman@unhas.ac.id"
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Dr. Siti Nurhaliza",
            "position": "Research Scientist",
            "bio": "PhD in Medical Physics focusing on brachytherapy dosimetry and novel applicator design. Active in international collaborative research projects.",
            "image_url": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
            "email": "siti.nurhaliza@unhas.ac.id"
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Dr. Muhammad Yusuf",
            "position": "Computational Physicist",
            "bio": "Specializes in Monte Carlo simulations and GPU-accelerated dose calculations. Developer of in-house treatment planning tools.",
            "image_url": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
            "email": "muhammad.yusuf@unhas.ac.id"
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Dr. Fatimah Zahra",
            "position": "Quality Assurance Physicist",
            "bio": "Leads the quality assurance program for all radiation therapy equipment. Expert in TG reports and regulatory compliance.",
            "image_url": "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop",
            "email": "fatimah.zahra@unhas.ac.id"
        }
    ]
    
    # Seed Schedule
    schedule_data = [
        {
            "day": "Monday",
            "time_slots": [
                {"time": "08:00 - 10:00", "activity": "LINAC QA", "status": "occupied"},
                {"time": "10:00 - 12:00", "activity": "Research Time", "status": "available"},
                {"time": "13:00 - 15:00", "activity": "CT Simulation", "status": "occupied"},
                {"time": "15:00 - 17:00", "activity": "Available", "status": "available"}
            ]
        },
        {
            "day": "Tuesday",
            "time_slots": [
                {"time": "08:00 - 10:00", "activity": "Dosimetry Training", "status": "occupied"},
                {"time": "10:00 - 12:00", "activity": "MRI Research", "status": "occupied"},
                {"time": "13:00 - 15:00", "activity": "Available", "status": "available"},
                {"time": "15:00 - 17:00", "activity": "Team Meeting", "status": "occupied"}
            ]
        },
        {
            "day": "Wednesday",
            "time_slots": [
                {"time": "08:00 - 10:00", "activity": "Available", "status": "available"},
                {"time": "10:00 - 12:00", "activity": "Patient Planning", "status": "occupied"},
                {"time": "13:00 - 15:00", "activity": "Monte Carlo Sim", "status": "occupied"},
                {"time": "15:00 - 17:00", "activity": "Available", "status": "available"}
            ]
        },
        {
            "day": "Thursday",
            "time_slots": [
                {"time": "08:00 - 10:00", "activity": "Equipment Maintenance", "status": "occupied"},
                {"time": "10:00 - 12:00", "activity": "Available", "status": "available"},
                {"time": "13:00 - 15:00", "activity": "Research Seminar", "status": "occupied"},
                {"time": "15:00 - 17:00", "activity": "Available", "status": "available"}
            ]
        },
        {
            "day": "Friday",
            "time_slots": [
                {"time": "08:00 - 10:00", "activity": "VMAT QA", "status": "occupied"},
                {"time": "10:00 - 12:00", "activity": "Available", "status": "available"},
                {"time": "13:00 - 15:00", "activity": "Journal Club", "status": "occupied"},
                {"time": "15:00 - 17:00", "activity": "Available", "status": "available"}
            ]
        }
    ]
    
    await db.equipment.insert_many(equipment_data)
    await db.publications.insert_many(publications_data)
    await db.staff.insert_many(staff_data)
    await db.schedule.insert_many(schedule_data)
    
    logger.info("Database seeded successfully")