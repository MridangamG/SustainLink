# SustainLink Backend

FastAPI backend for AI-powered SDG partnership platform.

## Tech Stack

- **Framework:** FastAPI
- **Database:** MongoDB (Motor async driver)
- **AI/ML:** Sentence Transformers (`all-MiniLM-L6-v2`)
- **Blockchain:** Ethereum Sepolia + Etherscan API

## Setup

### 1. Install Dependencies

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

### 2. Configure Environment

Copy `.env.example` to `.env` and update:

```
MONGODB_URI=mongodb://localhost:27017
MONGODB_DB=sustainlink
EMBEDDING_MODEL=sentence-transformers/all-MiniLM-L6-v2
ETHERSCAN_API_KEY=your_api_key_here  # Optional
```

### 3. Start MongoDB

Ensure MongoDB is running locally or update `MONGODB_URI` to point to MongoDB Atlas.

### 4. Seed Sample Data

```powershell
python scripts/seed_data.py
```

This will:

- Insert 18 sample organizations (NGOs, Startups, Universities, Government)
- Generate AI embeddings for each organization
- Insert sample partnerships

### 5. Run Development Server

```powershell
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

API will be available at `http://localhost:8000`

Interactive docs: `http://localhost:8000/docs`

## API Endpoints

### Organizations

- `POST /api/organizations` - Register new organization
- `GET /api/organizations` - List all organizations
- `GET /api/organizations/{id}` - Get organization details

### Matching

- `GET /api/matching/{org_id}` - Find top matching partners
  - Query params: `top_k`, `sdg`, `type`, `radius_km`, `origin_lat`, `origin_lng`

### Dashboard

- `GET /api/dashboard/stats` - Global statistics
- `GET /api/dashboard/sdg-distribution` - Projects per SDG
- `GET /api/dashboard/organization-types` - Org type distribution
- `GET /api/dashboard/partnerships/timeline` - Partnerships over time

### Partnerships

- `POST /api/partnerships` - Create partnership
- `GET /api/partnerships` - List all partnerships
- `GET /api/partnerships/verified` - List verified partnerships with blockchain proofs
- `GET /api/partnerships/{id}` - Get partnership details

### Health

- `GET /health` - Health check

## Project Structure

```
app/
├── routers/         # API route handlers
├── services/        # Business logic (AI, blockchain)
├── repositories/    # Database access layer
├── schemas.py       # Pydantic models
├── database.py      # MongoDB connection
├── config.py        # Settings
└── main.py          # FastAPI app

scripts/
└── seed_data.py     # Data seeding script
```

## AI Matching Algorithm

Weighted scoring:

- **60%** Semantic similarity (embeddings)
- **25%** SDG overlap
- **15%** Location proximity

## Notes

- First run downloads the embedding model (~90MB)
- Embeddings are precomputed and stored in MongoDB
- Blockchain verification is optional (requires Etherscan API key)
