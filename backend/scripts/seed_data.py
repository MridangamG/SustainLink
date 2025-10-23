import asyncio
import sys
from datetime import datetime, timedelta
from pathlib import Path

# Add parent directory to path for imports
sys.path.insert(0, str(Path(__file__).parent.parent))

from app.database import get_database
from app.repositories.organizations import replace_many as replace_organizations
from app.repositories.partnerships import replace_many as replace_partnerships
from app.services.embedding import generate_embeddings_batch

SAMPLE_ORGANIZATIONS = [
    {
        "name": "Clean Water Foundation",
        "type": "NGO",
        "location": {
            "city": "Mumbai",
            "state": "Maharashtra",
            "country": "India",
            "coordinates": {"lat": 19.0760, "lng": 72.8777},
        },
        "sdg_focus": [6, 13],
        "description": "Working on clean water access in rural Maharashtra through community-driven water purification projects. Need tech partners for mobile app development and data analytics.",
        "needs": ["Tech expertise", "Funding", "Student volunteers"],
        "website": "https://cleanwater.org",
        "contact_email": "info@cleanwater.org",
    },
    {
        "name": "Education for All Trust",
        "type": "NGO",
        "location": {
            "city": "Chennai",
            "state": "Tamil Nadu",
            "country": "India",
            "coordinates": {"lat": 13.0827, "lng": 80.2707},
        },
        "sdg_focus": [4, 10],
        "description": "Providing quality education to underprivileged children in Tamil Nadu. Looking for EdTech partners and curriculum development support from universities.",
        "needs": ["Educational technology", "Volunteers", "Partnerships"],
        "website": "https://educationforall.in",
        "contact_email": "contact@educationforall.in",
    },
    {
        "name": "Green Earth Initiative",
        "type": "NGO",
        "location": {
            "city": "Bangalore",
            "state": "Karnataka",
            "country": "India",
            "coordinates": {"lat": 12.9716, "lng": 77.5946},
        },
        "sdg_focus": [13, 15],
        "description": "Climate action through urban forestry and community awareness programs. Seeking partnerships with tech startups for carbon tracking solutions.",
        "needs": ["Technology", "Corporate partnerships", "Research collaboration"],
        "website": "https://greenearth.org",
        "contact_email": "hello@greenearth.org",
    },
    {
        "name": "Health Warriors Foundation",
        "type": "NGO",
        "location": {
            "city": "Delhi",
            "state": "Delhi",
            "country": "India",
            "coordinates": {"lat": 28.7041, "lng": 77.1025},
        },
        "sdg_focus": [3, 10],
        "description": "Providing healthcare services in underserved communities. Looking for telemedicine solutions and partnerships with medical institutions.",
        "needs": ["Medical technology", "Healthcare professionals", "Funding"],
        "website": "https://healthwarriors.in",
        "contact_email": "support@healthwarriors.in",
    },
    {
        "name": "Women Empowerment Trust",
        "type": "NGO",
        "location": {
            "city": "Pune",
            "state": "Maharashtra",
            "country": "India",
            "coordinates": {"lat": 18.5204, "lng": 73.8567},
        },
        "sdg_focus": [5, 8, 10],
        "description": "Empowering women through skill development and entrepreneurship programs. Need partners for vocational training and market access.",
        "needs": ["Corporate partnerships", "Training programs", "Microfinance"],
        "website": "https://womenempowerment.org",
        "contact_email": "info@womenempowerment.org",
    },
    {
        "name": "FilterTech Solutions",
        "type": "Startup",
        "location": {
            "city": "Mumbai",
            "state": "Maharashtra",
            "country": "India",
            "coordinates": {"lat": 19.0760, "lng": 72.8777},
        },
        "sdg_focus": [6, 9],
        "description": "Building affordable water purification technology for rural communities. Seeking NGO partners for field deployment and impact measurement.",
        "needs": ["Field partners", "Impact data", "Distribution networks"],
        "website": "https://filtertech.io",
        "contact_email": "partnerships@filtertech.io",
    },
    {
        "name": "CodeSchool India",
        "type": "Startup",
        "location": {
            "city": "Bangalore",
            "state": "Karnataka",
            "country": "India",
            "coordinates": {"lat": 12.9716, "lng": 77.5946},
        },
        "sdg_focus": [4, 9, 10],
        "description": "EdTech platform providing coding education to students from low-income backgrounds. Looking for NGO partners and government collaborations.",
        "needs": ["Content partners", "Government approvals", "Funding"],
        "website": "https://codeschool.in",
        "contact_email": "hello@codeschool.in",
    },
    {
        "name": "SolarBuddy Energy",
        "type": "Startup",
        "location": {
            "city": "Hyderabad",
            "state": "Telangana",
            "country": "India",
            "coordinates": {"lat": 17.3850, "lng": 78.4867},
        },
        "sdg_focus": [7, 13],
        "description": "Affordable solar energy solutions for off-grid communities. Seeking partnerships with rural development organizations and government bodies.",
        "needs": ["Installation partners", "Financing", "Government approvals"],
        "website": "https://solarbuddy.co.in",
        "contact_email": "partner@solarbuddy.co.in",
    },
    {
        "name": "FarmAI Technologies",
        "type": "Startup",
        "location": {
            "city": "Nagpur",
            "state": "Maharashtra",
            "country": "India",
            "coordinates": {"lat": 21.1458, "lng": 79.0882},
        },
        "sdg_focus": [2, 9, 13],
        "description": "AI-powered precision agriculture platform helping farmers optimize yields and reduce environmental impact. Need partnerships with farmer cooperatives.",
        "needs": ["Farmer networks", "Field testing", "Data partnerships"],
        "website": "https://farmai.tech",
        "contact_email": "connect@farmai.tech",
    },
    {
        "name": "HealthConnect",
        "type": "Startup",
        "location": {
            "city": "Chennai",
            "state": "Tamil Nadu",
            "country": "India",
            "coordinates": {"lat": 13.0827, "lng": 80.2707},
        },
        "sdg_focus": [3, 9],
        "description": "Telemedicine platform connecting rural patients with doctors. Looking for healthcare NGOs and hospital partnerships to expand reach.",
        "needs": ["Healthcare partnerships", "Funding", "Regulatory support"],
        "website": "https://healthconnect.app",
        "contact_email": "partnerships@healthconnect.app",
    },
    {
        "name": "SRMIST Tech Club",
        "type": "University",
        "location": {
            "city": "Chennai",
            "state": "Tamil Nadu",
            "country": "India",
            "coordinates": {"lat": 12.8230, "lng": 80.0444},
        },
        "sdg_focus": [4, 9, 17],
        "description": "Student-led tech initiatives working on SDG solutions. Have 200+ student volunteers ready to collaborate on real-world projects with NGOs and startups.",
        "needs": ["Real-world projects", "Mentorship", "Funding for prototypes"],
        "website": "https://srmist.edu.in/techclub",
        "contact_email": "techclub@srmist.edu.in",
    },
    {
        "name": "IIT Bombay Innovation Cell",
        "type": "University",
        "location": {
            "city": "Mumbai",
            "state": "Maharashtra",
            "country": "India",
            "coordinates": {"lat": 19.1334, "lng": 72.9133},
        },
        "sdg_focus": [9, 11, 12],
        "description": "Incubating technology solutions for sustainable development. Open to industry partnerships and field deployment opportunities.",
        "needs": ["Industry partnerships", "Field testing", "Scaling support"],
        "website": "https://iitb.ac.in/innovation",
        "contact_email": "innovation@iitb.ac.in",
    },
    {
        "name": "BITS Pilani Social Projects",
        "type": "University",
        "location": {
            "city": "Pilani",
            "state": "Rajasthan",
            "country": "India",
            "coordinates": {"lat": 28.3639, "lng": 75.5861},
        },
        "sdg_focus": [1, 10, 11],
        "description": "Student initiatives focused on poverty alleviation and community development. Looking for NGO partners for long-term impact projects.",
        "needs": ["NGO partnerships", "Funding", "Community access"],
        "website": "https://bits-pilani.ac.in/social",
        "contact_email": "social@pilani.bits-pilani.ac.in",
    },
    {
        "name": "NIT Trichy Engineers for SDGs",
        "type": "University",
        "location": {
            "city": "Tiruchirappalli",
            "state": "Tamil Nadu",
            "country": "India",
            "coordinates": {"lat": 10.7550, "lng": 78.7147},
        },
        "sdg_focus": [6, 7, 9],
        "description": "Engineering students developing solutions for water and energy challenges. Seeking field partners for technology validation.",
        "needs": ["Field testing sites", "Funding", "Technical mentorship"],
        "website": "https://nitt.edu/sdg",
        "contact_email": "sdg@nitt.edu",
    },
    {
        "name": "Delhi University Sustainability Forum",
        "type": "University",
        "location": {
            "city": "Delhi",
            "state": "Delhi",
            "country": "India",
            "coordinates": {"lat": 28.6862, "lng": 77.2120},
        },
        "sdg_focus": [11, 13, 17],
        "description": "Multidisciplinary student group working on urban sustainability and climate action. Open to collaborations with government and civil society.",
        "needs": ["Policy partners", "Research collaborations", "Funding"],
        "website": "https://du.ac.in/sustainability",
        "contact_email": "sustainability@du.ac.in",
    },
    {
        "name": "Maharashtra State SDG Cell",
        "type": "Government",
        "location": {
            "city": "Mumbai",
            "state": "Maharashtra",
            "country": "India",
            "coordinates": {"lat": 18.9388, "lng": 72.8354},
        },
        "sdg_focus": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17],
        "description": "State-level coordination for SDG implementation. Facilitating partnerships between government, NGOs, and private sector for achieving SDG targets.",
        "needs": ["Implementation partners", "Data sharing", "Public-private partnerships"],
        "website": "https://maharashtra.gov.in/sdg",
        "contact_email": "sdg@maharashtra.gov.in",
    },
    {
        "name": "Smart Cities Mission Chennai",
        "type": "Government",
        "location": {
            "city": "Chennai",
            "state": "Tamil Nadu",
            "country": "India",
            "coordinates": {"lat": 13.0827, "lng": 80.2707},
        },
        "sdg_focus": [11, 9, 7],
        "description": "Urban development initiative focused on sustainable infrastructure. Looking for technology partners and civic engagement solutions.",
        "needs": ["Technology solutions", "Citizen engagement", "Private investment"],
        "website": "https://smartcities.gov.in/chennai",
        "contact_email": "chennai@smartcities.gov.in",
    },
    {
        "name": "NITI Aayog Regional Office",
        "type": "Government",
        "location": {
            "city": "Delhi",
            "state": "Delhi",
            "country": "India",
            "coordinates": {"lat": 28.6139, "lng": 77.2090},
        },
        "sdg_focus": [17, 8, 9],
        "description": "Policy think tank facilitating partnerships for SDG achievement. Connecting stakeholders across sectors for collaborative development initiatives.",
        "needs": ["Multi-stakeholder partnerships", "Best practices", "Innovation"],
        "website": "https://niti.gov.in",
        "contact_email": "partnerships@niti.gov.in",
    },
]

SAMPLE_PARTNERSHIPS = [
    {
        "partnership_id": "p001",
        "org_a_id": "Clean Water Foundation",
        "org_b_id": "FilterTech Solutions",
        "sdg_goal": 6,
        "project_name": "Rural Water Purification Initiative",
        "description": "Installing 50 water purification units in rural Maharashtra villages",
        "status": "Active",
        "blockchain_tx": None,
        "start_date": datetime.utcnow() - timedelta(days=60),
        "verified": False,
    },
    {
        "partnership_id": "p002",
        "org_a_id": "Education for All Trust",
        "org_b_id": "CodeSchool India",
        "sdg_goal": 4,
        "project_name": "Digital Literacy Program",
        "description": "Teaching coding to 500 students in Tamil Nadu government schools",
        "status": "Active",
        "blockchain_tx": None,
        "start_date": datetime.utcnow() - timedelta(days=90),
        "verified": False,
    },
]


async def seed_data():
    db = get_database()

    print("🌱 Seeding organizations...")

    # Generate embeddings
    descriptions = [org["description"] for org in SAMPLE_ORGANIZATIONS]
    print(f"  Generating {len(descriptions)} embeddings...")
    embeddings = await generate_embeddings_batch(descriptions)

    # Prepare documents
    now = datetime.utcnow()
    org_documents = []
    for org, embedding in zip(SAMPLE_ORGANIZATIONS, embeddings):
        doc = org.copy()
        doc["embedding"] = embedding
        doc["created_at"] = now
        doc["updated_at"] = now
        org_documents.append(doc)

    # Replace organizations
    await replace_organizations(db, org_documents)
    print(f"  ✅ Inserted {len(org_documents)} organizations")

    print("\n🤝 Seeding partnerships...")
    partnership_documents = []
    for partnership in SAMPLE_PARTNERSHIPS:
        doc = partnership.copy()
        doc.setdefault("created_at", now)
        doc.setdefault("verified", False)
        partnership_documents.append(doc)

    await replace_partnerships(db, partnership_documents)
    print(f"  ✅ Inserted {len(partnership_documents)} partnerships")

    print("\n✨ Seeding complete!")


if __name__ == "__main__":
    asyncio.run(seed_data())
