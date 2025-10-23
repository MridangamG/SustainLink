import sys
import asyncio
from datetime import datetime

# Add parent directory to sys.path
sys.path.insert(0, 'E:\\SustainLink\\backend')

from motor.motor_asyncio import AsyncIOMotorClient

# Simplified sample data without embeddings
SIMPLE_ORGS = [
    {
        "name": "Clean Water Foundation",
        "type": "NGO",
        "location": {"city": "Mumbai", "state": "Maharashtra", "country": "India", "coordinates": {"lat": 19.0760, "lng": 72.8777}},
        "sdg_focus": [6, 14],
        "description": "Providing clean water solutions to underserved communities",
        "website": "https://cleanwater.org",
        "contact_email": "contact@cleanwater.org",
        "embedding": [0.0] * 384,  # Dummy embedding
        "created_at": datetime.utcnow()
    },
    {
        "name": "Education for All",
        "type": "NGO",
        "location": {"city": "Delhi", "state": "Delhi", "country": "India", "coordinates": {"lat": 28.6139, "lng": 77.2090}},
        "sdg_focus": [4, 10],
        "description": "Quality education for children in rural areas",
        "website": "https://eduforall.org",
        "contact_email": "info@eduforall.org",
        "embedding": [0.0] * 384,
        "created_at": datetime.utcnow()
    },
    {
        "name": "FilterTech Solutions",
        "type": "Startup",
        "location": {"city": "Bangalore", "state": "Karnataka", "country": "India", "coordinates": {"lat": 12.9716, "lng": 77.5946}},
        "sdg_focus": [6, 9],
        "description": "IoT-based water filtration systems for homes and schools",
        "website": "https://filtertech.in",
        "contact_email": "hello@filtertech.in",
        "embedding": [0.0] * 384,
        "created_at": datetime.utcnow()
    },
    {
        "name": "SRMIST",
        "type": "University",
        "location": {"city": "Chennai", "state": "Tamil Nadu", "country": "India", "coordinates": {"lat": 12.8230, "lng": 80.0444}},
        "sdg_focus": [4, 9, 11],
        "description": "Leading research university in India focused on innovation",
        "website": "https://srmist.edu.in",
        "contact_email": "info@srmist.edu.in",
        "embedding": [0.0] * 384,
        "created_at": datetime.utcnow()
    },
    {
        "name": "Maharashtra SDG Cell",
        "type": "Government",
        "location": {"city": "Mumbai", "state": "Maharashtra", "country": "India", "coordinates": {"lat": 19.0760, "lng": 72.8777}},
        "sdg_focus": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        "description": "State government body coordinating SDG implementation",
        "website": "https://maharashtra.gov.in/sdg",
        "contact_email": "sdg@maharashtra.gov.in",
        "embedding": [0.0] * 384,
        "created_at": datetime.utcnow()
    }
]

async def quick_seed():
    client = AsyncIOMotorClient("mongodb://localhost:27017/")
    db = client["sustainlink"]
    
    # Clear existing data
    await db.organizations.delete_many({})
    
    # Insert simple orgs
    result = await db.organizations.insert_many(SIMPLE_ORGS)
    print(f"✅ Inserted {len(result.inserted_ids)} organizations")
    
    client.close()

if __name__ == "__main__":
    asyncio.run(quick_seed())
    print("✨ Quick seed complete!")
