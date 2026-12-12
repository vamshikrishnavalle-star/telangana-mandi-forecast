export interface KnowledgeChunk {
  id: string;
  category:
    | 'overview'
    | 'dataset'
    | 'preprocessing'
    | 'models'
    | 'recommendation'
    | 'pipeline'
    | 'techstack'
    | 'dashboard'
    | 'team'
    | 'future';
  titleEn: string;
  titleTe: string;
  keywords: string[];
  synonyms: string[];
  answerEn: string;
  answerTe: string;
  route?: string;
  routeLabelEn?: string;
  routeLabelTe?: string;
  followUpsEn: string[];
  followUpsTe: string[];
}

export const PROJECT_KNOWLEDGE: KnowledgeChunk[] = [
  {
    id: 'overview',
    category: 'overview',
    titleEn: 'Project Overview & Problem Statement',
    titleTe: 'ప్రాజెక్ట్ అవలోకనం & సమస్య వివరణ',
    keywords: [
      'project',
      'about',
      'smart mandi',
      'overview',
      'problem',
      'objective',
      'goal',
      'telangana',
      'farmer',
      'why',
      'purpose',
      'abstract',
      'introduction',
    ],
    synonyms: [
      'what is this project',
      'explain the project',
      'capstone',
      'distress selling',
      'market intelligence',
      'ప్రాజెక్ట్',
      'వివరించండి',
    ],
    answerEn:
      '**Smart Mandi** is an AI-driven agricultural market intelligence and crop price forecasting system built for Telangana farmers.\n\n' +
      '• **Problem:** Smallholder farmers often sell immediately after harvest at low mandi rates because they lack 7–14 day price visibility and cannot easily compare whether hauling produce to another market yard covers transport costs.\n' +
      '• **Solution:** Smart Mandi combines **76,710** daily market records (2020–2026) with machine learning forecasting (**Random Forest**, **XGBoost**, **ARIMA**), a **Sell/Wait** storage-and-risk calculator, and **Haversine** cross-yard arbitrage in a bilingual (**English / తెలుగు**) dashboard.',
    answerTe:
      '**స్మార్ట్ మండి (Smart Mandi)** అనేది తెలంగాణ రైతుల కోసం రూపొందించిన AI ఆధారిత వ్యవసాయ మార్కెట్ ఇంటెలిజెన్స్ మరియు పంట ధరల అంచనా వ్యవస్థ.\n\n' +
      '• **సమస్య:** కోత తర్వాత రైతులకు 7–14 రోజుల ధరల అంచనా లేకపోవడంతో తక్కువ ధరకే వెంటనే అమ్మాల్సి వస్తుంది. అలాగే వేరే మార్కెట్ యార్డ్‌కు తీసుకెళ్తే రవాణా ఖర్చు తర్వాత లాభం వస్తుందో లేదో తెలుసుకోవడం కష్టం.\n' +
      '• **పరిష్కారం:** 2020–2026 మధ్య **76,710** రోజువారీ మార్కెట్ రికార్డులపై ML మోడల్స్ (Random Forest, XGBoost, ARIMA), **Sell/Wait** నిల్వ & రిస్క్ లెక్కింపు, మరియు **Haversine** దూర ఆధారిత మార్కెట్ పోలికను తెలుగు / ఇంగ్లీష్ డాష్‌బోర్డ్‌లో అందిస్తుంది.',
    route: '/',
    routeLabelEn: 'Go to Home Overview',
    routeLabelTe: 'హోమ్ పేజీ చూడండి',
    followUpsEn: [
      'What dataset and crops are covered?',
      'Which ML model performs best and why?',
      'How does the Sell/Wait engine work?',
    ],
    followUpsTe: [
      'ఈ ప్రాజెక్ట్‌లో ఏ పంటలు మరియు డేటా ఉన్నాయి?',
      'ఏ ML మోడల్ ఉత్తమంగా పనిచేస్తుంది?',
      'Sell/Wait సలహా ఎలా లెక్కించబడుతుంది?',
    ],
  },
  {
    id: 'dataset',
    category: 'dataset',
    titleEn: 'Dataset, Sources, Crops & Market Yards',
    titleTe: 'డేటాసెట్, వనరులు, పంటలు & మార్కెట్ యార్డులు',
    keywords: [
      'dataset',
      'data',
      'records',
      'rows',
      'crops',
      'commodities',
      'yards',
      'mandis',
      'sources',
      'agmarknet',
      'open-meteo',
      'msp',
      'portal',
      'telangana',
      '76710',
    ],
    synonyms: [
      'how many records',
      'which crops',
      'which yards',
      'where is data from',
      'data.gov.in',
      'data.telangana.gov.in',
      'cacp',
      'డేటాసెట్',
      'పంటలు',
      'యార్డులు',
    ],
    answerEn:
      '**Dataset & Coverage:**\n' +
      '• **Volume:** **76,710** historical daily records (**2020–2026**), with **15,342** rows per commodity.\n' +
      '• **5 Target Crops:** Cotton, Chilli, Maize, Paddy, and Turmeric.\n' +
      '• **10 Market Yards:** 6 core historical yards (**Hyderabad RCI Market**, **Warangal Gurramguda**, **Karimnagar BCCL Market**, **Nizamabad**, **Khammam**, **Adilabad**) plus 4 live-tracked regional yards (**Medak**, **Suryapet**, **Mahbubnagar**, **Nalgonda**).\n' +
      '• **Official Sources:** Government of India Agmarknet (`data.gov.in`), Telangana Open Data Portal (`data.telangana.gov.in`), CACP Minimum Support Price (MSP) schedules, and Open-Meteo rainfall feeds.',
    answerTe:
      '**డేటాసెట్ మరియు కవరేజ్:**\n' +
      '• **పరిమాణం:** 2020–2026 మధ్య **76,710** రోజువారీ మార్కెట్ రికార్డులు (ప్రతి పంటకు **15,342** రికార్డులు).\n' +
      '• **5 పంటలు:** పత్తి (Cotton), మిర్చి (Chilli), మొక్కజొన్న (Maize), వరి/ధాన్యం (Paddy), పసుపు (Turmeric).\n' +
      '• **10 మార్కెట్ యార్డులు:** హైదరాబాద్ RCI, వరంగల్ గుర్రంగూడ, కరీంనగర్ BCCL, నిజామాబాద్, ఖమ్మం, ఆదిలాబాద్ (కోర్ హిస్టారికల్), మరియు మెదక్, సూర్యాపేట, మహబూబ్‌నగర్, నల్గొండ.\n' +
      '• **డేటా వనరులు:** Agmarknet (`data.gov.in`), Telangana Open Data Portal, CACP MSP పట్టికలు, మరియు Open-Meteo వర్షపాతం డేటా.',
    route: '/market-comparison',
    routeLabelEn: 'Compare All 10 Market Yards',
    routeLabelTe: '10 మార్కెట్ యార్డులను పోల్చండి',
    followUpsEn: [
      'How is the data cleaned and engineered?',
      "What is today's Cotton price?",
      'How does the daily update pipeline work?',
    ],
    followUpsTe: [
      'డేటా క్లీనింగ్ మరియు ఫీచర్ ఇంజనీరింగ్ ఎలా జరుగుతుంది?',
      'ఈరోజు పత్తి ధర ఎంత?',
      'రోజువారీ ఆటోమేటిక్ అప్‌డేట్ ఎలా పనిచేస్తుంది?',
    ],
  },
  {
    id: 'preprocessing',
    category: 'preprocessing',
    titleEn: 'Preprocessing & Leakage-Free Feature Engineering',
    titleTe: 'ప్రీప్రాసెసింగ్ & లీకేజ్-రహిత ఫీచర్ ఇంజనీరింగ్',
    keywords: [
      'preprocessing',
      'cleaning',
      'outliers',
      'iqr',
      'missing',
      'forward fill',
      'features',
      'feature engineering',
      'leakage',
      'lag',
      'rolling',
      'kharif',
      'rabi',
    ],
    synonyms: [
      'how was data cleaned',
      'data leakage',
      '12 features',
      'holiday gaps',
      'duplicates',
      'ఫీచర్ ఇంజనీరింగ్',
      'క్లీనింగ్',
    ],
    answerEn:
      '**Data Cleaning & 12-Feature Engineering:**\n' +
      '• **Cleaning:** Standardizes timestamps, maps yard aliases (e.g., `"rci market"` → `"Hyderabad RCI Market"`), and drops duplicates on `(date, market_yard, commodity, variety)`.\n' +
      '• **Holiday Gaps & Outliers:** Forward-fills Sunday/holiday closures up to **7 days** (`limit=7`) so stale prices do not bleed across off-seasons, and flags extreme prices outside `[Q1 - 1.5·IQR, Q3 + 1.5·IQR]`.\n' +
      '• **Strict No-Leakage Grouping:** All **12** features—price lags (`1, 7, 14, 30` days), arrival lags (`1, 7` days), `7`-day rolling mean/std/volatility, `msp_gap_pct`, `7`-day rainfall, and Kharif/Rabi/harvest flags—are computed strictly inside `(market_yard, commodity)` groups.',
    answerTe:
      '**డేటా క్లీనింగ్ & 12 ఫీచర్ల నిర్మాణం:**\n' +
      '• **శుభ్రపరచడం:** తేదీలను ప్రామాణీకరించి, వేర్వేరుగా ఉన్న యార్డ్ పేర్లను (ఉదా. `"rci market"` → `"Hyderabad RCI Market"`) ఏకీకృతం చేసి, డూప్లికేట్ రికార్డులను తొలగిస్తుంది.\n' +
      '• **సెలవులు & అవుట్‌లయర్స్:** ఆదివారాలు/సెలవుల కోసం గరిష్టంగా **7 రోజుల** (`limit=7`) forward-fill వాడుతుంది మరియు `1.5 × IQR` పరిధితో అసాధారణ ధరలను గుర్తిస్తుంది.\n' +
      '• **లీకేజ్ నివారణ:** 1, 7, 14, 30 రోజుల ధర లాగ్స్, 7 రోజుల రోలింగ్ సగటు/వోలటిలిటీ, `msp_gap_pct`, వర్షపాతం, మరియు ఖరీఫ్/రబీ ఫ్లాగ్స్ అన్నీ `(market_yard, commodity)` గ్రూప్‌ల లోపలే లెక్కించబడతాయి.',
    route: '/seasonal',
    routeLabelEn: 'Explore Seasonal Patterns',
    routeLabelTe: 'సీజనల్ నమూనాలు చూడండి',
    followUpsEn: [
      'Why did Random Forest beat ARIMA and XGBoost?',
      'What are the seasonal Kharif vs Rabi trends?',
      'What is ARIMA?',
    ],
    followUpsTe: [
      'Random Forest ఎందుకు ARIMA, XGBoost కంటే మెరుగ్గా పనిచేసింది?',
      'ఖరీఫ్ మరియు రబీ ధరల తేడా ఎంత?',
      'ARIMA అంటే ఏమిటి?',
    ],
  },
  {
    id: 'models',
    category: 'models',
    titleEn: 'ML Models & Why Random Forest Won',
    titleTe: 'ML మోడల్స్ & Random Forest ఎందుకు ఉత్తమమైంది',
    keywords: [
      'model',
      'models',
      'random forest',
      'xgboost',
      'arima',
      'moving average',
      'naive',
      'mae',
      'rmse',
      'mape',
      'mase',
      'accuracy',
      'directional',
      'comparison',
      'viva',
    ],
    synonyms: [
      'why random forest',
      'why not arima',
      'why not lstm',
      'best model',
      'evaluation metrics',
      'holdout',
      'మోడల్',
      'రాండమ్ ఫారెస్ట్',
    ],
    answerEn:
      '**Why Random Forest Won (30-Day Chronological Holdout):**\n' +
      '• **Random Forest (100 trees):** Best **MAE (`₹159.88/q`)**, **MAPE (`1.87%`)**, **MASE (`0.684`)**, and **Directional Accuracy (`81.20%`)** — a **27.5%** MAE reduction over Naive persistence (`₹220.45/q`).\n' +
      '• **vs. XGBoost (`MAE ₹164.62`, `RMSE ₹239.04`):** XGBoost gets slightly lower RMSE on large spikes because sequential boosting penalizes big errors, while Random Forest’s bootstrap averaging handles daily auction noise better on typical errors and direction calls.\n' +
      '• **vs. ARIMA(1,1,1) (`MAE ₹196.42`) & Moving Avg (`₹182.36`):** Classical ARIMA is univariate (past prices only) and misses arrival volume, MSP floors, rainfall, and festival/harvest features.',
    answerTe:
      '**Random Forest ఎందుకు గెలిచింది (30-రోజుల టెస్ట్ విండో):**\n' +
      '• **Random Forest (100 ట్రీస్):** అత్యల్ప **MAE (`₹159.88/క్వింటాల్`)**, **MAPE (`1.87%`)**, **MASE (`0.684`)**, మరియు అత్యధిక **Directional Accuracy (`81.20%`)** సాధించింది — ఇది Naive మోడల్ (`₹220.45`) కంటే 27.5% మెరుగు.\n' +
      '• **XGBoost (`MAE ₹164.62`, `RMSE ₹239.04`) తో పోలిస్తే:** పెద్ద ధరల మార్పులపై XGBoost కొంచెం తక్కువ RMSE ఇస్తుంది, కానీ రోజువారీ మార్కెట్ శబ్దాన్ని (noise) Random Forest సగటు విధానం మెరుగ్గా తట్టుకుంటుంది.\n' +
      '• **ARIMA(1,1,1) (`₹196.42`) తో పోలిస్తే:** ARIMA కేవలం గత ధరలనే చూస్తుంది; రాకలు, MSP, వర్షపాతం మరియు సీజన్ ఫీచర్లను తీసుకోలేదు.',
    route: '/models',
    routeLabelEn: 'View Model Performance Charts',
    routeLabelTe: 'మోడల్ పనితీరు చార్టులు చూడండి',
    followUpsEn: [
      'Show live model metrics table',
      'How does the Sell/Wait engine work?',
      'What features are fed into Random Forest?',
    ],
    followUpsTe: [
      'మోడల్ మెట్రిక్స్ పట్టిక చూపించు',
      'Sell/Wait సలహా సూత్రం ఏమిటి?',
      'Random Forest కు ఏ ఫీచర్లు ఇస్తారు?',
    ],
  },
  {
    id: 'recommendation',
    category: 'recommendation',
    titleEn: 'Sell/Wait Engine & Haversine Spatial Arbitrage',
    titleTe: 'Sell/Wait ఇంజిన్ & Haversine రవాణా లాభ లెక్కింపు',
    keywords: [
      'sell',
      'wait',
      'recommendation',
      'advisory',
      'storage',
      'godown',
      'risk',
      'haversine',
      'transport',
      'freight',
      'arbitrage',
      'distance',
      'formula',
      'net gain',
    ],
    synonyms: [
      'how does sell wait work',
      'when to sell',
      'when to wait',
      'transport cost',
      'storage cost',
      'margin',
      'అమ్మాలా ఆగాలా',
      'రవాణా ఖర్చు',
    ],
    answerEn:
      '**Decision & Arbitrage Logic (`src/recommendation.py`):**\n' +
      '• **Net Gain Formula:** `G_net = P̂_(t+h) − P_t − (0.001 · h · P_t) − (0.02 · P_t)`\n' +
      '  – `0.1%/day` (`0.001`) deducts godown storage cost over `h` days.\n' +
      '  – `2.0%` (`0.02`) deducts a downside volatility risk buffer.\n' +
      '• **Decision Rule:** Advises **Wait** only when `G_net / P_t > 3.0%` **and** model confidence `≥ 0.60`; otherwise advises **Sell Now**.\n' +
      '• **Cross-Yard Arbitrage:** Uses the **Haversine** formula (`R = 6,371 km`) to compute distance between yards and deducts road freight (`₹0.50/km/quintal` in FastAPI; `₹50/quintal` quick estimate in the UI) to rank net returns.',
    answerTe:
      '**Sell/Wait & మార్కెట్ పోలిక సూత్రాలు (`src/recommendation.py`):**\n' +
      '• **నికర లాభం సూత్రం:** `G_net = P̂_(t+h) − P_t − (0.001 · h · P_t) − (0.02 · P_t)`\n' +
      '  – రోజుకు `0.1%` గోదాము నిల్వ ఖర్చు, మరియు `2.0%` ధర తగ్గుదల రిస్క్ తగ్గించబడతాయి.\n' +
      '• **నిర్ణయ నియమం:** నికర లాభం `3.0%` కంటే ఎక్కువ ఉండి, విశ్వాసం (confidence) `≥ 0.60` ఉన్నప్పుడే **Wait** అని సలహా ఇస్తుంది; లేదంటే **Sell Now** అని చెబుతుంది.\n' +
      '• **Haversine రవాణా లెక్క:** భూమి వ్యాసార్థం `6,371 km` తో యార్డుల మధ్య దూరాన్ని లెక్కించి, రవాణా ఖర్చు (`₹0.50/km/క్వింటాల్`) తీసివేసి అత్యధిక నికర ధర ఇచ్చే యార్డ్‌ను చూపిస్తుంది.',
    route: '/recommendation',
    routeLabelEn: 'Open Sell/Wait Calculator',
    routeLabelTe: 'Sell/Wait కాలిక్యులేటర్ తెరవండి',
    followUpsEn: [
      'Should I sell Cotton in Hyderabad RCI Market?',
      'Which market yard has the best Chilli price?',
      'What is the 7-day forecast for Turmeric?',
    ],
    followUpsTe: [
      'హైదరాబాద్ RCI లో పత్తి అమ్మాలా లేక ఆగాలా?',
      'మిర్చికి ఏ మార్కెట్ యార్డ్‌లో ఎక్కువ ధర ఉంది?',
      'పసుపు 7-రోజుల ధర అంచనా ఏమిటి?',
    ],
  },
  {
    id: 'pipeline',
    category: 'pipeline',
    titleEn: 'Automated Daily ML Pipeline (GitHub Actions)',
    titleTe: 'రోజువారీ ఆటోమేటిక్ ML పైప్‌లైన్ (GitHub Actions)',
    keywords: [
      'pipeline',
      'daily',
      'automation',
      'github actions',
      'cron',
      'workflow',
      'retrain',
      'update',
      'sync',
      'json',
      'runtime',
    ],
    synonyms: [
      'how does it update daily',
      'end to end',
      'daily_pipeline',
      'cold start',
      'vercel cdn',
      'రోజువారీ అప్‌డేట్',
    ],
    answerEn:
      '**Automated Daily End-to-End Pipeline:**\n' +
      '• **Schedule:** `.github/workflows/daily_pipeline.yml` runs automatically every day (and supports manual triggers), completing in about **3 min 53 s**.\n' +
      '• **Steps:** `src/daily_pipeline.py` fetches fresh mandi prices from `data.gov.in` / Telangana Open Data Portal and weather from Open-Meteo, cleans & engineers features, retrains/updates forecasts, and exports fresh static JSONs into `frontend/public/data/`.\n' +
      '• **Why Static JSON + Vercel CDN:** Committing updated JSON triggers Vercel to serve forecasts globally in milliseconds, avoiding the ~50-second cold starts of idle free-tier Python servers.',
    answerTe:
      '**రోజువారీ ఆటోమేటిక్ ML పైప్‌లైన్:**\n' +
      '• **షెడ్యూల్:** `.github/workflows/daily_pipeline.yml` ప్రతిరోజూ ఆటోమేటిక్‌గా నడుస్తుంది (సుమారు **3 నిమిషాల 53 సెకన్లు** పడుతుంది).\n' +
      '• **దశలు:** `src/daily_pipeline.py` తాజా మండి ధరలు మరియు వాతావరణ డేటాను సేకరించి, క్లీనింగ్ & ఫీచర్ ఇంజనీరింగ్ చేసి, మోడల్ అంచనాలను `frontend/public/data/` లోని JSON ఫైళ్ళకు అప్‌డేట్ చేస్తుంది.\n' +
      '• **Vercel CDN ప్రయోజనం:** దీనివల్ల ఉచిత Python సర్వర్ల 50-సెకన్ల cold-start ఆలస్యం లేకుండా వెబ్‌సైట్ తక్షణమే లోడ్ అవుతుంది.',
    route: '/',
    routeLabelEn: 'Check Latest Pipeline Date on Home',
    routeLabelTe: 'హోమ్‌లో తాజా తేదీ చూడండి',
    followUpsEn: [
      'What tech stack is used in Smart Mandi?',
      'When was the data last updated?',
      'What are the limitations and future enhancements?',
    ],
    followUpsTe: [
      'ఈ ప్రాజెక్ట్‌లో వాడిన టెక్ స్టాక్ ఏమిటి?',
      'డేటా చివరిసారిగా ఎప్పుడు అప్‌డేట్ అయింది?',
      'భవిష్యత్ మెరుగుదలలు ఏమిటి?',
    ],
  },
  {
    id: 'techstack',
    category: 'techstack',
    titleEn: 'Technology Stack & System Architecture',
    titleTe: 'టెక్నాలజీ స్టాక్ & సిస్టమ్ ఆర్కిటెక్చర్',
    keywords: [
      'tech',
      'stack',
      'architecture',
      'react',
      'vite',
      'typescript',
      'tailwind',
      'fastapi',
      'python',
      'vercel',
      'leaflet',
      'recharts',
      'scikit-learn',
      'backend',
      'frontend',
    ],
    synonyms: [
      'technologies used',
      'framework',
      'libraries',
      'how is it built',
      'deployment',
      'టెక్నాలజీ',
      'ఆర్కిటెక్చర్',
    ],
    answerEn:
      '**Smart Mandi Tech Stack:**\n' +
      '• **Frontend (Vercel):** React 18, TypeScript, Vite, Tailwind CSS, Recharts (interactive forecast & seasonal charts), Leaflet + React-Leaflet (Telangana geospatial mandi map), Lucide Icons.\n' +
      '• **ML & Data Science (Python):** Pandas, NumPy, Scikit-Learn (Random Forest), XGBoost, Statsmodels (`ARIMA(1,1,1)`), plus 14 unit tests.\n' +
      '• **Backend & Automation:** FastAPI (`backend/app.py`) for live API serving + GitHub Actions (`daily_pipeline.yml`) syncing daily JSON snapshots to Vercel.',
    answerTe:
      '**స్మార్ట్ మండి టెక్నాలజీ స్టాక్:**\n' +
      '• **ఫ్రంటెండ్ (Vercel):** React 18, TypeScript, Vite, Tailwind CSS, Recharts (చార్టులు), Leaflet (తెలంగాణ మార్కెట్ మ్యాప్), Lucide Icons.\n' +
      '• **ML & డేటా సైన్స్ (Python):** Pandas, NumPy, Scikit-Learn (Random Forest), XGBoost, Statsmodels (`ARIMA(1,1,1)`), మరియు 14 యూనిట్ టెస్టులు.\n' +
      '• **బ్యాకెండ్ & ఆటోమేషన్:** FastAPI (`backend/app.py`) మరియు రోజువారీ JSON సింక్ కోసం GitHub Actions.',
    route: '/',
    routeLabelEn: 'Explore Dashboard',
    routeLabelTe: 'డాష్‌బోర్డ్ చూడండి',
    followUpsEn: [
      'Explain all 6 pages of the dashboard',
      'How does the daily GitHub Actions pipeline work?',
      'Who built this project?',
    ],
    followUpsTe: [
      'డాష్‌బోర్డ్‌లోని 6 పేజీల గురించి వివరించండి',
      'రోజువారీ GitHub Actions పైప్‌లైన్ ఎలా పనిచేస్తుంది?',
      'ఈ ప్రాజెక్ట్‌ను ఎవరు నిర్మించారు?',
    ],
  },
  {
    id: 'dashboard',
    category: 'dashboard',
    titleEn: 'Dashboard Pages & Features Guide',
    titleTe: 'డాష్‌బోర్డ్ పేజీలు & ఫీచర్ల గైడ్',
    keywords: [
      'dashboard',
      'pages',
      'sections',
      'navigation',
      'ticker',
      'map',
      'home',
      'forecast page',
      'market comparison',
      'seasonal patterns',
      'recommendation page',
      'telugu',
      'language',
    ],
    synonyms: [
      'what pages are on the website',
      'explain each section',
      'how to use website',
      'వెబ్‌సైట్',
      'పేజీలు',
    ],
    answerEn:
      '**6 Core Dashboard Pages:**\n' +
      '1. **Home (`/`):** Scrolling live market ticker (red/green trends), today’s Cotton benchmark, 10-yard summary table, and interactive Telangana Leaflet map with Haversine distance lines.\n' +
      '2. **Price Forecast (`/forecast`):** 7-day & 14-day forecasts with 95% confidence bands for any crop and yard.\n' +
      '3. **Market Comparison (`/market-comparison`):** Ranks all 10 yards by modal price, 7-day trend, and arrivals.\n' +
      '4. **Model Performance (`/models`):** Side-by-side MAE, RMSE, MAPE, MASE, and Directional Accuracy comparisons.\n' +
      '5. **Seasonal Patterns (`/seasonal`):** Monthly cycles, Kharif vs. Rabi averages, and 2020–2026 annual trends.\n' +
      '6. **Recommendation (`/recommendation`):** Interactive Sell/Wait & transport profit calculator.',
    answerTe:
      '**డాష్‌బోర్డ్‌లోని 6 ప్రధాన పేజీలు:**\n' +
      '1. **Home (`/`):** లైవ్ మండి టిక్కర్, ఈరోజు పత్తి బెంచ్‌మార్క్, 10 యార్డుల పట్టిక, మరియు Haversine దూరాలతో తెలంగాణ మ్యాప్.\n' +
      '2. **Price Forecast (`/forecast`):** ఏ పంటకైనా 7/14 రోజుల ధరల అంచనా మరియు 95% కాన్ఫిడెన్స్ బ్యాండ్‌లు.\n' +
      '3. **Market Comparison (`/market-comparison`):** 10 యార్డుల ధరలు, 7-రోజుల ట్రెండ్ మరియు రాకల పోలిక.\n' +
      '4. **Model Performance (`/models`):** 5 ML మోడల్స్ యొక్క MAE, RMSE, MAPE, MASE, Directional Accuracy పోలిక.\n' +
      '5. **Seasonal Patterns (`/seasonal`):** నెలవారీ సైకిల్స్, ఖరీఫ్ vs రబీ ధరలు, 2020–2026 ట్రెండ్స్.\n' +
      '6. **Recommendation (`/recommendation`):** Sell/Wait మరియు రవాణా నికర లాభ కాలిక్యులేటర్.',
    route: '/forecast',
    routeLabelEn: 'Open Price Forecast',
    routeLabelTe: 'ధరల అంచనా తెరవండి',
    followUpsEn: [
      "What is today's Cotton price?",
      'Compare market yards for Chilli',
      'How does Sell/Wait calculate storage cost?',
    ],
    followUpsTe: [
      'ఈరోజు పత్తి ధర ఎంత?',
      'మిర్చి కోసం మార్కెట్ యార్డులను పోల్చండి',
      'Sell/Wait నిల్వ ఖర్చును ఎలా లెక్కిస్తుంది?',
    ],
  },
  {
    id: 'team',
    category: 'team',
    titleEn: 'Project Team, Mentor & University',
    titleTe: 'ప్రాజెక్ట్ బృందం, మెంటార్ & విశ్వవిద్యాలయం',
    keywords: [
      'team',
      'authors',
      'students',
      'mentor',
      'professor',
      'supervisor',
      'vamshi',
      'mrinalini',
      'lpu',
      'university',
      'contributors',
    ],
    synonyms: [
      'who made this',
      'who built this',
      'group members',
      'teammates',
      'faculty mentor',
      'బృందం',
      'రచయితలు',
    ],
    answerEn:
      '**Project Team & Academic Supervision (Lovely Professional University, School of CSE):**\n' +
      '• **1st Author / Lead:** Vamshi Krishna (`Reg. No.: 12308678`)\n' +
      '• **Co-Authors:** M Yasasri (`12307424`), Pamidi Lakshmi Geethika (`12317641`), Renusree Rachapalli (`12317171`), Purnasri Venkata Sai Krishna Kunapuli (`12300988`), and Pakkela Venkatesh (`12321067`)\n' +
      '• **Faculty Mentor:** Dr. Mrinalini Rana (`UID: 22138`)',
    answerTe:
      '**ప్రాజెక్ట్ బృందం & మెంటార్ (లవ్లీ ప్రొఫెషనల్ యూనివర్సిటీ, School of CSE):**\n' +
      '• **ప్రధాన రచయిత:** వంశీ కృష్ణ (Vamshi Krishna, `12308678`)\n' +
      '• **సహ-రచయితలు:** M యశశ్రీ (`12307424`), పామిడి లక్ష్మీ గీతిక (`12317641`), రేణుశ్రీ రాచపల్లి (`12317171`), పూర్ణశ్రీ వెంకట సాయి కృష్ణ కూనపులి (`12300988`), పక్కెల వెంకటేష్ (`12321067`)\n' +
      '• **ఫ్యాకల్టీ మెంటార్:** Dr. మృణాలిని రాణా (`UID: 22138`)',
    followUpsEn: [
      'What is the project overview?',
      'What tech stack is used?',
      'What are the future enhancements?',
    ],
    followUpsTe: [
      'ప్రాజెక్ట్ అవలోకనం చెప్పండి',
      'టెక్నాలజీ స్టాక్ ఏమిటి?',
      'భవిష్యత్ మెరుగుదలలు ఏమిటి?',
    ],
  },
  {
    id: 'future',
    category: 'future',
    titleEn: 'Limitations & Future Enhancements',
    titleTe: 'పరిమితులు & భవిష్యత్ మెరుగుదలలు',
    keywords: [
      'future',
      'limitations',
      'improvements',
      'osrm',
      'shap',
      'whatsapp',
      'voice',
      'grade',
      'moisture',
      'weather',
      'roadmap',
    ],
    synonyms: [
      'what is next',
      'drawbacks',
      'challenges',
      'future work',
      'భవిష్యత్',
      'పరిమితులు',
    ],
    answerEn:
      '**Current Limitations & Planned Future Work:**\n' +
      '• **Road Routing:** Replace straight-line Haversine distance with real road-network routing via **OSRM**.\n' +
      '• **Crop Quality & Moisture:** Model FAQ/grade and moisture adjustments beyond modal price.\n' +
      '• **Explainability & Alerts:** Add **SHAP** feature explanations for every forecast and **Telugu WhatsApp / voice alerts** for farmers.\n' +
      '• **Weather Archives:** Pull multi-year historical weather archives during full retraining.',
    answerTe:
      '**ప్రస్తుత పరిమితులు & భవిష్యత్ ప్రణాళికలు:**\n' +
      '• **రోడ్ రూటింగ్:** సరళ రేఖ Haversine దూరానికి బదులుగా **OSRM** ద్వారా అసలు రహదారి దూరాన్ని లెక్కించడం.\n' +
      '• **పంట నాణ్యత & తేమ:** మోడల్ ధరలతో పాటు నాణ్యత గ్రేడ్ మరియు తేమ శాతాన్ని మోడల్‌లో చేర్చడం.\n' +
      '• **వివరణలు & అలర్ట్‌లు:** ప్రతి అంచనాకు **SHAP** వివరణలు మరియు రైతులకు **తెలుగు WhatsApp / వాయిస్ అలర్ట్‌లు** అందించడం.',
    followUpsEn: [
      'Which ML model performs best right now?',
      'How does the Sell/Wait calculator work?',
      'Who built Smart Mandi?',
    ],
    followUpsTe: [
      'ప్రస్తుతం ఏ ML మోడల్ ఉత్తమంగా ఉంది?',
      'Sell/Wait కాలిక్యులేటర్ ఎలా పనిచేస్తుంది?',
      'స్మార్ట్ మండిని ఎవరు నిర్మించారు?',
    ],
  },
];
