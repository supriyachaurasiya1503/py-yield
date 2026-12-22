# PV-Yield

**Address-to-kWh rooftop solar feasibility analyzer for Indian homes — combining satellite roof measurement, shading analysis, hourly solar physics, and PM Surya Ghar financial modeling.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-py--yield.vercel.app-f97316?style=for-the-badge)](https://py-yield.vercel.app)
[![Backend API](https://img.shields.io/badge/Backend%20API-Render-46e3b7?style=for-the-badge)](https://pv-yield-backend.onrender.com)
[![Swagger Docs](https://img.shields.io/badge/API%20Docs-Swagger%20UI-85ea2d?style=for-the-badge)](https://pv-yield-backend.onrender.com/docs)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)

---

## Live Links

| Service | URL | Notes |
|---------|-----|-------|
| **Frontend (Vercel)** | https://py-yield.vercel.app | Next.js production app |
| **Backend API (Render)** | https://pv-yield-backend.onrender.com | FastAPI Docker service (Free tier) |
| **Interactive API Docs** | https://pv-yield-backend.onrender.com/docs | OpenAPI / Swagger UI |

> **Demo Mode Note:** The live free-tier deployment runs with `USE_MOCK_GEOCODING=true`, `USE_MOCK_IMAGERY=true` (sample satellite imagery), and **live** EU JRC PVGIS hourly solar irradiance (`USE_MOCK_WEATHER=false`) so anyone can test the full pipeline without Google Cloud billing. Because Render's free tier provides 512 MB RAM, use **Draw outline** in the live demo for instant polygon-based roof analysis; **Click roof (MobileSAM)** requires a 1–2 GB RAM host or local Docker.

---

## Overview

Most online solar calculators ask homeowners to guess their roof size or enter a monthly electricity bill and multiply by a flat rule of thumb. **PV-Yield** replaces guesswork with a physics- and geometry-driven pipeline:

- **Problem:** Homeowners lack an accessible, transparent tool that accounts for real rooftop dimensions, orientation, shading obstacles, local weather, state-specific electricity tariffs, and government subsidies.
- **Solution:** PV-Yield lets a user enter an address, mark their roof on satellite imagery (via AI segmentation or manual polygon outline), packs standard solar panels onto the usable area, simulates 8,760 hourly generation steps using `pvlib` + PVGIS TMY irradiance, and computes net-metered savings, PM Surya Ghar central/state subsidies, loan EMI, and payback period.

---

## Key Features

- **Interactive Rooftop Selection:** Click-to-segment (MobileSAM), manual polygon outline tracing, or auto-detection on `1280×1280` satellite imagery.
- **OSM Building-Footprint Clipping & Azimuth Estimation:** Bounds AI masks to OpenStreetMap building polygons and infers roof azimuth when available.
- **Shading & Obstacle Filtering:** Detects roof obstacles and casts sun-path shadows to isolate usable roof area.
- **2D Panel Layout Optimizer:** Packs solar modules with roof setbacks in both portrait and landscape orientations to maximize capacity (kWp).
- **8,760-Hour Solar Physics Simulation:** Uses `pvlib` (NREL PVWatts model) with EU JRC PVGIS Typical Meteorological Year (TMY) data (with NASA POWER fallback).
- **India Financial Modeling:** Calculates PM Surya Ghar central subsidy, state top-ups, DISCOM net-metering savings, 20-year lifetime savings, payback period, and SBI Surya Ghar loan EMI across major Indian states.
- **Printable Feasibility Report:** Clean print-stylesheet PDF export directly from the browser.

---

## Technology Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Recharts, Framer Motion, Lucide Icons |
| **Backend** | Python 3.11, FastAPI, Uvicorn, Pydantic Settings, HTTPX |
| **Computer Vision & ML** | PyTorch (CPU), MobileSAM (`vit_t`), OpenCV (`opencv-python-headless`), Pillow, NumPy |
| **Solar Physics & Data** | `pvlib` (PVWatts), Pandas, EU JRC PVGIS TMY API, NASA POWER API, OpenStreetMap Overpass API |
| **DevOps & Hosting** | Docker, GitHub Actions CI, Render (Backend), Vercel (Frontend) |

---

## System Architecture

```mermaid
flowchart LR
    U[User Browser<br/>Next.js on Vercel] -->|GET /geocode| API[FastAPI Backend<br/>Docker on Render]
    U -->|GET /satellite| API
    U -->|POST /analyze| API

    subgraph Pipeline [Backend Analysis Pipeline]
        GEO[Geocoding &<br/>Satellite Imagery] --> SEG[Roof Segmentation<br/>MobileSAM / Polygon + OSM Clip]
        SEG --> SHD[Shading & Obstacle<br/>Analysis]
        SHD --> LAY[2D Panel Layout<br/>Optimizer]
        LAY --> PHY[PVGIS TMY Weather +<br/>pvlib PVWatts Simulation]
        PHY --> FIN[India Financial Model<br/>Subsidy, Tariffs, EMI, Payback]
    end

    API --> Pipeline
```

---

## Application Workflow

1. **Address Search:** User enters a street address; `/geocode` resolves coordinates and `/satellite` loads the rooftop image.
2. **Rooftop Selection & Options:** User either clicks points on the roof (MobileSAM) or traces a polygon outline, and selects their state/DISCOM, monthly electricity consumption (kWh), and optional tilt/azimuth overrides.
3. **Full Pipeline Execution (`POST /analyze`):** Backend computes usable roof area, panel count, system kWp, annual/monthly kWh generation, and financial metrics.
4. **Report & PDF Export:** Frontend displays a plain-language recommendation verdict, rooftop summary card, annual/monthly generation charts, financial breakdown, and a one-click PDF report export.

---

## Application Screenshots

All screenshots below were captured directly from the live deployed application at [`https://py-yield.vercel.app`](https://py-yield.vercel.app) (running with sample satellite imagery and live PVGIS solar weather data).

| Landing Page & Address Search | Satellite Rooftop Selector |
|---|---|
| ![Landing Page](docs/screenshots/01-landing-page.png) | ![Satellite Rooftop Selector](docs/screenshots/02-satellite-rooftop-selector.png) |

| Polygon Roof Outline | Solar Energy & Financial Dashboard |
|---|---|
| ![Polygon Outline](docs/screenshots/03-rooftop-polygon-outline.png) | ![Solar Dashboard](docs/screenshots/04-solar-analysis-dashboard.png) |

| Monthly Generation Chart | Printable PDF Report & Footer |
|---|---|
| ![Monthly Generation Chart](docs/screenshots/05-monthly-generation-chart.png) | ![Report and Footer](docs/screenshots/06-pdf-report-and-footer.png) |

| Mobile Responsive — Hero | Mobile Responsive — Results |
|---|---|
| ![Mobile Hero](docs/screenshots/07-mobile-hero.png) | ![Mobile Results](docs/screenshots/08-mobile-results.png) |

---

## Local Installation

### Prerequisites

- Python 3.11+
- Node.js 20+
- (Optional) Google Maps API key with Geocoding API and Maps Static API enabled for live satellite mode

### 1. Clone the repository

```bash
git clone https://github.com/supriyachaurasiya1503/py-yield.git
cd py-yield
```

### 2. Run the backend

```bash
cd backend
python -m venv .venv

# Windows (PowerShell)
.\.venv\Scripts\Activate.ps1
# macOS / Linux
# source .venv/bin/activate

pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload
```

- Backend API root: `http://localhost:8000`
- Swagger docs: `http://localhost:8000/docs`

### 3. Run the frontend

```bash
cd frontend
npm ci
cp .env.example .env.local
npm run dev
```

- Frontend app: `http://localhost:3000`

---

## Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Default / Example |
|---|---|---|
| `GOOGLE_MAPS_API_KEY` | Google Maps API key (required by settings; any placeholder works in mock mode) | `your_google_maps_key_here` |
| `USE_MOCK_GEOCODING` | Return sample coordinates offline instead of calling Google Geocoding | `true` (dev) / `false` (live) |
| `USE_MOCK_IMAGERY` | Serve bundled sample satellite PNGs instead of Google Static Maps | `true` (dev) / `false` (live) |
| `USE_MOCK_WEATHER` | Use synthetic weather instead of live PVGIS / NASA POWER | `false` |
| `WEATHER_SOURCE` | `pvgis` (default, India TMY) or `nasa` | `pvgis` |
| `CORS_ORIGINS` | Comma-separated allowed frontend origins | `http://localhost:3000,http://127.0.0.1:3000` |

### Frontend (`frontend/.env.local`)

| Variable | Description | Default / Example |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | Base URL of the FastAPI backend | `http://localhost:8000` |

---

## Project Structure

```text
py-yield/
├── .github/workflows/ci.yml   # GitHub Actions CI (frontend lint/build + backend import check)
├── render.yaml                # Render Blueprint for backend Docker deployment
├── docs/screenshots/          # Live application screenshots
├── backend/
│   ├── Dockerfile             # Python 3.11-slim + CPU PyTorch + pre-cached MobileSAM weights
│   ├── requirements.txt
│   ├── sample_data/images/    # Bundled sample satellite imagery for offline/demo mode
│   └── app/
│       ├── config.py          # Pydantic settings & environment configuration
│       ├── main.py            # FastAPI routes (/, /ping, /geocode, /satellite, /segment, /analyze)
│       └── services/
│           ├── geocoding.py   # Address -> lat/lng
│           ├── imagery.py     # Satellite PNG + meters-per-pixel geometry
│           ├── sam_model.py   # Lazy cached MobileSAM predictor loader
│           ├── segmentation.py# AI point segmentation & manual polygon mask
│           ├── footprints.py  # OpenStreetMap building footprint & azimuth estimation
│           ├── shading.py     # Obstacle detection & sun-path shadow casting
│           ├── panel_layout.py# 2D panel packing optimizer
│           ├── weather.py     # PVGIS TMY & NASA POWER hourly weather
│           ├── pvwatts.py     # pvlib PVWatts generation simulation
│           ├── pipeline.py    # End-to-end orchestrator
│           └── finance/       # India subsidy slabs, DISCOM tariffs, net metering, EMI & payback
└── frontend/
    ├── package.json
    ├── lib/api.ts             # Typed backend API client
    └── app/
        ├── page.tsx           # 3-stage interactive workflow
        └── components/        # Header, Hero, RoofSelector, AnalysisOptions, Results, MonthlyChart, Verdict, Footer
```

---

## Deployment

- **Frontend (Vercel):** Deployed from `frontend/` with `NEXT_PUBLIC_API_URL=https://pv-yield-backend.onrender.com`.
- **Backend (Render):** Deployed via `render.yaml` / `backend/Dockerfile` with `CORS_ORIGINS=https://py-yield.vercel.app,http://localhost:3000`. The Dockerfile pre-downloads the ~40 MB `mobile_sam.pt` checkpoint during build so cold starts do not wait on model downloads.

---

## Known Limitations

- **Free-Tier Backend Memory (512 MB):** Render's free instance provides 512 MB RAM, which handles polygon-based roof analysis (`Draw outline`), PVGIS weather fetching, shading, panel layout, `pvlib` simulation, and financial modeling cleanly, but is insufficient for PyTorch + MobileSAM inference (`Click roof`). Hosting the Docker container on a 1–2 GB RAM instance enables MobileSAM in production.
- **Demo Satellite Imagery:** The live deployment uses bundled sample imagery (`USE_MOCK_IMAGERY=true`) to avoid paid Google Cloud Static Maps / Geocoding billing.
- **Pre-Feasibility Estimates:** Financial and generation outputs are engineering estimates; final system sizing should be confirmed with an on-site installer survey.

---

## Maintainer

**Supriya Chaurasiya**
- GitHub: [@supriyachaurasiya1503](https://github.com/supriyachaurasiya1503)
- Repository: [https://github.com/supriyachaurasiya1503/py-yield](https://github.com/supriyachaurasiya1503/py-yield)

---

## License & Acknowledgments

Released under the **MIT License**.

Built with open-source tools and public datasets:
- [MobileSAM](https://github.com/ChaoningZhang/MobileSAM) (Apache-2.0)
- [pvlib-python](https://github.com/pvlib/pvlib-python) (BSD-3-Clause)
- [EU JRC PVGIS](https://re.jrc.ec.europa.eu/pvgis/) & [NASA POWER](https://power.larc.nasa.gov/)
- [OpenStreetMap](https://www.openstreetmap.org/) Overpass API
