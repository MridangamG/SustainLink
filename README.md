# SustainLink

**AI-Driven Partnership Platform for SDG Collaboration**

> Built for SUSTAINOVATE 2025 @ SRMIST

---

## 🎯 **Overview**

SustainLink is an AI-powered platform that matches organizations working on UN Sustainable Development Goals (SDGs) and verifies their partnerships using blockchain technology. Think of it as a **dating app for NGOs, startups, universities, and government bodies**.

### **Core Features**

✅ **AI-Powered Partner Matching** - Smart algorithms find relevant partners in seconds  
✅ **Real-Time Dashboard** - Visualize partnerships, SDG distribution, and global impact  
✅ **Blockchain Verification** - Ethereum Sepolia testnet integration for transparent proof  
✅ **Interactive Map** - See the global network of organizations  
✅ **3-Step Registration** - Easy onboarding for organizations

---

## 🏗️ **Tech Stack**

### **Backend**

- FastAPI (Python)
- MongoDB (Motor async driver)
- Sentence Transformers (`all-MiniLM-L6-v2`) for AI embeddings
- Ethereum Sepolia + Etherscan API

### **Frontend**

- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router
- Recharts (analytics)
- React Leaflet (maps)
- Lucide React (icons)

---

## 📦 **Project Structure**

```
SustainLink/
├── backend/
│   ├── app/
│   │   ├── routers/          # API endpoints
│   │   ├── services/         # AI matching, blockchain
│   │   ├── repositories/     # Database layer
│   │   ├── schemas.py        # Pydantic models
│   │   └── main.py           # FastAPI app
│   ├── scripts/
│   │   └── seed_data.py      # Sample data loader
│   ├── requirements.txt
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   ├── pages/            # Route pages
│   │   ├── types/            # TypeScript types
│   │   ├── lib/              # Utilities
│   │   └── App.tsx
│   ├── package.json
│   └── README.md
│
└── README.md (this file)
```

---

## 🚀 **Quick Start**

### **Prerequisites**

- Python 3.10+
- Node.js 18+
- MongoDB (local or Atlas)

### **1. Backend Setup**

```powershell
cd backend

# Create virtual environment
python -m venv venv
.\venv\Scripts\Activate.ps1

# Install dependencies
pip install -r requirements.txt

# Configure environment
copy .env.example .env
# Edit .env with your MongoDB URI

# Seed sample data (18 organizations)
python scripts/seed_data.py

# Start server
uvicorn app.main:app --reload --port 8000
```

**Backend will run at:** `http://localhost:8000`  
**API Docs:** `http://localhost:8000/docs`

### **2. Frontend Setup**

```powershell
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

**Frontend will run at:** `http://localhost:5173`

---

## 🎮 **Demo Walkthrough**

### **1. Home Page**

- Hero section with call-to-action
- Feature highlights (AI, blockchain, impact tracking)
- Live stats (156 partnerships, 89 active projects, 2.3M people impacted)

### **2. Register Organization**

- **Step 1:** Basic info (name, type, location, coordinates)
- **Step 2:** Select SDG focus areas (multi-select from 17 SDGs)
- **Step 3:** Description + needs (AI generates embeddings automatically)

### **3. Find Partners**

- Select your organization
- Click "Find Matches"
- AI returns top 5 matches with similarity scores
- Filter by SDG, location, organization type

### **4. Explore Impact Dashboard**

- **Stats cards:** Partnerships, active projects, organizations, people impacted
- **Charts:**
  - Bar chart: Projects per SDG
  - Pie chart: Organization type distribution
- **Interactive map:** See all organizations with pins

### **5. Verified Partnerships**

- View blockchain-verified partnerships
- See Ethereum transaction details
- Link to Etherscan explorer

### **6. Organization Profile**

- Detailed view of any organization
- Contact information
- SDG focus areas with color coding
- Location and description

---

## 🤖 **AI Matching Algorithm**

```python
Match Score (0-100) =
  60% × Semantic Similarity (AI embeddings)
+ 25% × SDG Overlap (shared goals)
+ 15% × Location Proximity (distance)
```

**Example:**

- **Clean Water Foundation** (Mumbai, SDG 6, 13)
- **FilterTech Solutions** (Mumbai, SDG 6, 9)
- **Match:** 92% (same SDG 6, same city, similar mission)

---

## ⛓️ **Blockchain Integration**

### **How It Works**

1. Partnership created with optional `blockchain_tx` field
2. Backend fetches transaction from Sepolia using Etherscan API
3. Extracts: hash, block number, timestamp, explorer URL
4. Displays verification badge + "View on Etherscan" link

### **Sample Verified Partnership**

```json
{
  "project_name": "Rural Water Purification Initiative",
  "blockchain_tx": "0x7a3f9...b2c8",
  "verified": true,
  "transaction": {
    "hash": "0x7a3f9...b2c8",
    "block_number": 12345678,
    "timestamp": "2025-01-15T10:30:00Z",
    "explorer_url": "https://sepolia.etherscan.io/tx/0x7a3f9...b2c8"
  }
}
```

**Note:** For MVP, we demonstrate with sample transactions. Full smart contract deployment is optional.

---

## 📊 **Sample Data**

The seed script (`backend/scripts/seed_data.py`) loads **18 organizations**:

- **5 NGOs:** Clean Water Foundation, Education for All, Green Earth, Health Warriors, Women Empowerment
- **5 Startups:** FilterTech, CodeSchool, SolarBuddy, FarmAI, HealthConnect
- **5 Universities:** SRMIST, IIT Bombay, BITS Pilani, NIT Trichy, Delhi University
- **3 Government:** Maharashtra SDG Cell, Smart Cities Chennai, NITI Aayog

All have:

- Real coordinates (India-based)
- Multiple SDG focus areas
- AI-generated embeddings
- Contact details

---

## 🧪 **Testing**

### **Backend**

```powershell
cd backend

# Check syntax
python -m compileall app

# Run seed script
python scripts/seed_data.py

# Test API endpoints
# Visit http://localhost:8000/docs
```

### **Frontend**

```powershell
cd frontend

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 📝 **API Endpoints**

### **Organizations**

- `POST /api/organizations` - Register
- `GET /api/organizations` - List all
- `GET /api/organizations/{id}` - Get details

### **Matching**

- `GET /api/matching/{org_id}?top_k=5` - Find partners

### **Dashboard**

- `GET /api/dashboard/stats` - Global metrics
- `GET /api/dashboard/sdg-distribution` - SDG breakdown
- `GET /api/dashboard/organization-types` - Type distribution

### **Partnerships**

- `POST /api/partnerships` - Create
- `GET /api/partnerships` - List all
- `GET /api/partnerships/verified` - Blockchain-verified only
- `GET /api/partnerships/{id}` - Get details

---

## 🎨 **Design System**

### **Colors (Tailwind Config)**

```js
{
  primary: '#1976D2',    // SDG Blue
  success: '#4CAF50',    // SDG Green
  warning: '#FF9800',    // Orange
  danger: '#F44336',     // Red
  background: '#F5F7FA', // Light gray
  textDark: '#2C3E50',   // Dark blue-gray
}
```

### **SDG Colors**

Each SDG has its official UN color (17 total). Used in badges, charts, and cards.

---

## 🏆 **Success Criteria (MVP)**

✅ Register 15+ sample organizations  
✅ AI matching returns results in <2 seconds  
✅ Dashboard displays charts and map  
✅ At least 1 blockchain transaction viewable  
✅ Responsive design (mobile + desktop)  
✅ No critical bugs in demo flow  
✅ Page load time <3 seconds

---

## 🚧 **Known Limitations (MVP)**

- No user authentication (register without login)
- No real-time chat between organizations
- Blockchain verification is read-only (sample transactions)
- Map markers use default Leaflet icons
- No email notifications
- Limited to India-based organizations in sample data

---

## 📚 **Resources**

- [FastAPI Docs](https://fastapi.tiangolo.com)
- [React + Vite](https://vitejs.dev)
- [Sentence Transformers](https://www.sbert.net)
- [Recharts](https://recharts.org)
- [React Leaflet](https://react-leaflet.js.org)
- [Etherscan API](https://docs.etherscan.io)

---

## 🤝 **Contributing**

This is a hackathon MVP built in 3-4 weeks. Future enhancements:

- User authentication (JWT)
- Real-time messaging
- Advanced filters (date range, impact metrics)
- Mobile app (React Native)
- Multi-language support
- AI chatbot for partnership recommendations
- Smart contract deployment for on-chain partnerships

---

## 📄 **License**

MIT License - feel free to use for your own projects!

---

## 👥 **Team**

Built for **SUSTAINOVATE 2025** at SRMIST

**Contact:** techclub@srmist.edu.in

---

## 🎤 **Elevator Pitch (30 seconds)**

_"We built SDG Nexus—an AI-powered platform that matches organizations working on sustainability goals. Think of it as a dating app for NGOs, startups, and universities. Our AI analyzes their work and instantly finds relevant partners. Blockchain verifies their partnerships, building trust. We've already connected 18 organizations in our demo, and we're looking for 10 pilot partners to scale this globally."_

---

**Empowering Collaboration. Accelerating Impact. 🚀**
