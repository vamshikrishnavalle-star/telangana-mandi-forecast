# 🌾 Smart Mandi Advisory — Telangana Price Forecasting & Sell-Time Advisory

> **Price forecasting and sell-time advisory for Telangana farmers using daily market yard data.**  
> Built end-to-end: Python ML pipeline → FastAPI backend → Bilingual (EN / తెలుగు) React + Leaflet dashboard.

[![Smart Mandi Home Dashboard](docs/dashboard/home-preview.jpg)](https://telangana-mandi-forecast.vercel.app/)

---

## 🚀 Live Deployments

| Service | Platform | URL | Status |
|:--------|:---------|:----|:-------|
| **React Dashboard** (Frontend) | Vercel | https://telangana-mandi-forecast.vercel.app/ | 🟢 Live  |
| **FastAPI Backend** | Render | [https://telangana-mandi-forecast.onrender.com](https://telangana-mandi-forecast.onrender.com) | 🟢 Live |
| **API Docs (Swagger UI)** | Render | [https://telangana-mandi-forecast.onrender.com/docs](https://telangana-mandi-forecast.onrender.com/docs) | 🟢 Live |

> **Note:** The free-tier Render instance spins down after 15 minutes of inactivity.  
> The first request after idle may take **up to 50 seconds** to cold-start. Subsequent requests are instant.

---

## 📊 Key Results & System Architecture

- **Best Model (100-Tree Random Forest, 30-Day Chronological Holdout):** **₹159.88/quintal MAE** (**27.5% error reduction** vs. Naive `₹220.45/q`), **1.87% MAPE**, **0.684 MASE**, and **81.20% directional accuracy** across 76,710 daily records (2020–2026).
- **Decision Engine:** Combines 7–14 day forecasts with `0.1%/day` storage cost, `2.0%` risk buffer, and Haversine road-freight arbitrage across 10 Telangana AMCs.

```mermaid
flowchart LR
    A["Agmarknet + Telangana Open Data + Open-Meteo"] --> B["Leakage-Safe Pipeline (76,710 rows)"]
    B --> C["Random Forest / XGBoost / ARIMA(1,1,1)"]
    C --> D["FastAPI Backend (Render) + Daily GitHub Actions"]
    D --> E["Sell/Wait + Haversine Arbitrage Engine"]
    E --> F["Bilingual EN/TE React + Leaflet Dashboard (Vercel)"]
```

---

## 🔌 Live API Endpoints

Base URL: `https://telangana-mandi-forecast.onrender.com`

| Method | Endpoint | Description |
|:-------|:---------|:------------|
| `GET` | `/` | Service info and endpoint directory |
| `GET` | `/api/v1/health` | Health check |
| `GET` | `/api/v1/mandi/latest` | Latest modal prices (filter by `?commodity=Cotton`) |
| `GET` | `/api/v1/forecast` | 7–30 day ML price forecast with 95% CI (`?commodity=Cotton&yard=Warangal+Gurramguda`) |
| `POST` | `/api/v1/recommendation` | Sell-now vs wait advisory from the recommendation engine |
| `GET` | `/api/v1/mandi/arbitrage` | Inter-mandi transport arbitrage opportunity (`?commodity=Cotton`) |
| `GET` | `/api/v1/weather` | Live weather data for a yard (`?yard=Hyderabad+RCI+Market`) |
| `GET` | `/docs` | Interactive Swagger UI |

**Supported Commodities:** Cotton · Chilli · Maize · Paddy · Turmeric  
**Supported Market Yards (10):** Hyderabad RCI Market · Warangal Gurramguda · Karimnagar BCCL Market · Nizamabad · Khammam · Adilabad · Medak · Suryapet · Mahbubnagar · Nalgonda

---

## ✨ Key Features

- **🤖 Bilingual Smart Mandi AI Chatbot (EN / తెలుగు):** Floating assistant widget on every page powered by a 100% client-side, zero-API-key engine (`chatbotEngine.ts` + `chatbotKnowledge.ts`) grounded in both live daily market JSONs and full project/Viva documentation.
- **📈 7-Day & 14-Day Price Forecasting:** Random Forest, XGBoost, ARIMA(1,1,1), Moving Average, and Naive models with 95% confidence bounds.
- **🗺️ Geospatial Telangana Market Map:** Interactive Leaflet map with a highlighted Telangana state boundary polygon (`telanganaBoundary.ts`), per-crop live price filter, and Haversine distance lines.
- **⚖️ Sell/Wait & Arbitrage Engine:** Factors `0.1%/day` storage cost, `2.0%` forecast risk discount, and inter-district freight to recommend optimal selling timing and yards.
- **🌐 Native Telugu Experience:** Instant `EN / తెలుగు` switcher styled with custom **Potti Sreeramulu** Telugu typography.
- **🔄 Automated Daily ML Pipeline:** GitHub Actions (`.github/workflows/daily_pipeline.yml`) fetches daily Agmarknet/Telangana portal data + Open-Meteo rainfall, retrains models, and updates `frontend/public/data/*.json` for zero-cold-start Vercel serving.

---

## 🗂️ Project Structure

```
telangana-mandi-forecast/
├── 📁 src/                        # Core ML pipeline (Python)
│   ├── data_audit.py              # Phase 1 – Data audit
│   ├── data_cleaning.py           # Phase 2 – Cleaning & integration
│   ├── exploratory_analysis.py    # Phase 3 – EDA & visualisations
│   ├── feature_engineering.py     # Phase 4 – Feature creation
│   ├── models.py                  # Phase 5 – Baseline models
│   ├── advanced_models.py         # Phase 6 – ARIMA, RF, XGBoost
│   ├── evaluation.py              # Phase 7 – Model evaluation
│   ├── daily_pipeline.py          # Automated daily ingestion, retrain & JSON export
│   └── recommendation.py          # Phase 8 – Sell-time recommendation engine
│
├── 📁 .github/workflows/
│   └── daily_pipeline.yml         # Daily cron ML + JSON sync workflow
│
├── 📁 backend/                    # FastAPI Realtime API
│   └── app.py                     # All API endpoints
│
├── 📁 frontend/                   # React + TypeScript + Leaflet Dashboard
│   ├── public/
│   │   ├── data/                  # Daily-synced JSON snapshots, forecasts & metrics
│   │   └── fonts/                 # Potti Sreeramulu Regular Telugu font
│   ├── src/
│   │   ├── api/client.ts          # API client for backend
│   │   ├── components/            # Navbar, MandiTicker, ProjectChatbot, TelanganaMap
│   │   ├── context/               # Bilingual EN / తెలుగు LanguageContext
│   │   ├── data/                  # chatbotKnowledge.ts, telanganaBoundary.ts
│   │   ├── pages/                 # Home, Forecast, MarketComparison, Models, Seasonal, Recommendation
│   │   ├── services/              # dataLoader.ts, chatbotEngine.ts
│   │   └── App.tsx
│   ├── package.json
│   └── vercel.json                # SPA routing config for Vercel
│
├── 📁 app/                        # Streamlit dashboard (Phase 9)
│   └── app.py
│
├── 📁 data/
│   ├── raw/                       # Raw market yard CSVs
│   └── processed/
│       └── market_data_cleaned.csv  # 76,710 records (2020–2026)
│
├── 📁 models/                     # Trained ML model artifacts (.pkl)
├── 📁 reports/                    # EDA & evaluation reports
├── 📁 tests/                      # 14-test suite (all passing)
├── Dockerfile                     # Docker config for Render backend
├── requirements.txt               # Python dependencies
├── vercel.json                    # Vercel deployment config (root)
└── deployment.md                  # Full deployment guide
```

---

## 📊 Development Phases

| Phase | Description | Key Output |
|:------|:-----------|:-----------|
| **Phase 0** | Project setup & scaffold | `requirements.txt`, `.gitignore`, `PROJECT.md` |
| **Phase 1** | Data audit & selection | `src/data_audit.py`, `data/raw/` |
| **Phase 2** | Cleaning & integration | `market_data_cleaned.csv` (76,710 records) |
| **Phase 3** | Exploratory analysis | `reports/` with plots & insights |
| **Phase 4** | Feature engineering | Lag features, rolling stats, season flags |
| **Phase 5** | Baseline models | Linear regression, moving average |
| **Phase 6** | Advanced models | ARIMA, Random Forest, XGBoost |
| **Phase 7** | Evaluation | MAE, RMSE, MAPE metrics per commodity |
| **Phase 8** | Recommendation engine | Sell-now vs wait with storage cost & risk discount |
| **Phase 9** | Streamlit dashboard | Plotly Mapbox Telangana district map |
| **Phase 10** | Tests & documentation | 14/14 tests passing, final report |
| **Phase 11** | React frontend | Vite + TypeScript + Leaflet interactive map |
| **Phase 12** | FastAPI backend | Real-time price, forecast, arbitrage & weather APIs |
| **Phase 13** | Daily ML CI/CD | GitHub Actions `daily_pipeline.yml` syncing daily JSONs to Vercel |
| **Phase 14** | AI Chatbot & Map Polish | Bilingual Smart Mandi AI Chatbot, Potti Sreeramulu Telugu UI, state boundary & live crop map filter |

---

## 🛠️ Tech Stack

### Frontend
- **React 18** + **TypeScript** + **Vite**
- **Tailwind CSS** — utility-first styling
- **Leaflet / React-Leaflet** — interactive Telangana district map
- **Lucide React** — icons
- Deployed on **Vercel**

### Backend
- **Python 3.11** + **FastAPI** + **Uvicorn**
- **Pandas** + **NumPy** — data processing
- **Scikit-learn / XGBoost / statsmodels** — ML forecasting
- Deployed on **Render** (Docker)

### ML Pipeline
- **Data**: 76,710 daily records across 6 Telangana market yards (2020–2026)
- **Models**: ARIMA, Random Forest, XGBoost with 95% confidence intervals
- **Recommendation Engine**: Factors gross gain, 0.1%/day storage cost, 2% risk discount

---

## 💻 Local Development

### 1. Clone the repository
```bash
git clone https://github.com/vamshikrishnavalle-star/telangana-mandi-forecast.git
cd telangana-mandi-forecast
```

### 2. Backend (FastAPI)
```bash
pip install -r requirements.txt
cd backend
uvicorn app:app --reload --port 8000
# API live at: http://localhost:8000
# Swagger UI:  http://localhost:8000/docs
```

### 3. Frontend (React)
```bash
cd frontend
npm install
# Create a .env file:
echo "VITE_API_BASE_URL=http://localhost:8000/api/v1" > .env
npm run dev
# Dashboard at: http://localhost:5173
```

### 4. Streamlit Dashboard (optional)
```bash
cd app
streamlit run app.py
```

### 5. Run Tests
```bash
python run_tests.py
# Expected: 14/14 tests passing
```

---

## 🌍 Environment Variables

### Frontend (Vercel)
| Variable | Value |
|:---------|:------|
| `VITE_API_BASE_URL` | `https://telangana-mandi-forecast.onrender.com/api/v1` |

### Backend (Render)
| Variable | Value |
|:---------|:------|
| `PORT` | Auto-injected by Render |

---

## 📈 Model Performance (30-Day Chronological Holdout)

| Model | MAE (₹/q) | RMSE (₹/q) | MAPE (%) | MASE | Directional Accuracy |
|:------|----------:|-----------:|---------:|-----:|---------------------:|
| **Random Forest (Selected)** | **₹159.88** | ₹245.43 | **1.87%** | **0.684** | **81.20%** |
| **XGBoost** | ₹164.62 | **₹239.04** | 1.97% | 0.704 | 78.31% |
| **Moving Average (7d)** | ₹182.36 | ₹269.73 | 2.34% | 0.780 | 49.94% |
| **ARIMA(1,1,1)** | ₹196.42 | ₹248.58 | 2.10% | 0.797 | 77.78% |
| **Naive Baseline** | ₹220.45 | ₹326.01 | 2.84% | 0.943 | 48.39% |

---

## 👨‍💻 Author

**Vamshi Krishna** — [github.com/vamshikrishnavalle-star](https://github.com/vamshikrishnavalle-star)

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.
