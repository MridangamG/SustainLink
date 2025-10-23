# SustainLink - Frontend

AI-Driven Partnership Platform for SDG Collaboration

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Recharts (charts)
- React Leaflet (maps)
- Lucide React (icons)

## Setup

### Install Dependencies

```powershell
cd frontend
npm install
```

### Environment (Optional)

Create `.env` if you need to customize the API URL:

```
VITE_API_URL=http://localhost:8000
```

### Development Server

```powershell
npm run dev
```

The frontend will run on `http://localhost:5173` and proxy API calls to the FastAPI backend at `http://localhost:8000`.

### Build for Production

```powershell
npm run build
```

## Project Structure

```
src/
├── components/      # Reusable components (Layout, etc.)
├── pages/           # Route pages (Home, Register, Dashboard, etc.)
├── types/           # TypeScript type definitions
├── lib/             # Utilities (SDG colors, helpers)
├── App.tsx          # Main app with routing
├── main.tsx         # Entry point
└── index.css        # Global styles (Tailwind)
```

## Key Features

- **Home**: Hero section with stats
- **Register**: 3-step org registration wizard
- **Find Partners**: AI-powered matching interface
- **Dashboard**: Charts, maps, and analytics
- **Verified Partnerships**: Blockchain-verified partnerships with Etherscan links
- **Partner Profile**: Detailed organization view

## Notes

- The Leaflet map requires a Leaflet CSS import in `index.html`.
- All TypeScript errors will clear after running `npm install`.
