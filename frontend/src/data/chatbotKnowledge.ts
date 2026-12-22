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
    | 'future'
    | 'sop'
    | 'metrics'
    | 'eda'
    | 'features'
    | 'api';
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
      '• **Net Gain Formula:** `G_net = P̂_(t+h) − P_t − (0.001 · h · P_t) − (0.02 · P̂_(t+h))`\n' +
      '  – `0.1%/day` (`0.001 · P_t`) deducts godown storage cost over `h` days.\n' +
      '  – `2.0%` (`0.02 · P̂_(t+h)`) deducts a downside volatility risk buffer.\n' +
      '• **Decision Rule:** Advises **Wait** only when `G_net / P_t > 3.0%` **and** model confidence `≥ 0.60`; otherwise advises **Sell Now**.\n' +
      '• **Cross-Yard Arbitrage:** Uses the **Haversine** formula (`R = 6,371 km`) to compute distance between yards and deducts road freight (`₹0.50/km/quintal` in FastAPI; `₹50/quintal` quick estimate in the UI) to rank net returns.',
    answerTe:
      '**Sell/Wait & మార్కెట్ పోలిక సూత్రాలు (`src/recommendation.py`):**\n' +
      '• **నికర లాభం సూత్రం:** `G_net = P̂_(t+h) − P_t − (0.001 · h · P_t) − (0.02 · P̂_(t+h))`\n' +
      '  – రోజుకు `0.1%` గోదాము నిల్వ ఖర్చు (`0.001 · P_t`), మరియు అంచనా ధరపై `2.0%` రిస్క్ తగ్గింపు (`0.02 · P̂_(t+h)`) తీసివేయబడతాయి.\n' +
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
      'టెక్ స్టాక్',
      'టెక్నాలజీ స్టాక్',
      'పైప్‌లైన్',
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
  {
    id: 'sop_ingestion',
    category: 'sop',
    titleEn: '8-Step Daily SOP & 4-Tier Data Ingestion',
    titleTe: '8-దశల రోజువారీ SOP & డేటా సేకరణ ప్రాధాన్యత',
    keywords: [
      'sop',
      'standard operating procedure',
      'ingestion',
      'priority',
      'fallback',
      'ckan',
      'dkan',
      'schedule',
      'ist',
      'utc',
      '20:00',
      '14:30',
      'steps',
    ],
    synonyms: [
      'end to end sop',
      'ingestion priority',
      '4 tier',
      'how data is fetched',
      'రోజువారీ విధానం',
    ],
    answerEn:
      '**8-Step End-to-End Daily SOP (14:30 UTC / 20:00 IST via GitHub Actions):**\n' +
      '1. **4-Tier Ingestion (`src/ingestion.py`):** Priority 1 `data.gov.in` Agmarknet API (`DATA_GOV_API_KEY`) → Priority 2 Telangana CKAN API → Priority 3 Telangana DKAN v1 public API (`ffbdd40f-573f-4160-9bea-3fba961834c5`, no key) → Priority 4 local cleaned archive, plus Open-Meteo rainfall across 10 yard coordinates.\n' +
      '2. **Audit & Cleaning (`data_audit.py`, `data_cleaning.py`):** Canonical yard/crop names, deduplication, `ffill(limit=7)`, `1.5 × IQR` outlier checks.\n' +
      '3. **EDA (`exploratory_analysis.py`):** Annual trends, Kharif/Rabi spreads, arrival correlations → `eda_summary.json`.\n' +
      '4. **Feature Engineering (`feature_engineering.py`):** 8 base columns → 37 engineered columns → 12 `FEATURE_COLS`.\n' +
      '5. **Chronological Split & Evaluation:** Strict last-30-day holdout.\n' +
      '6–8. **Forecast Export, Recommendation & Vercel Sync:** Updates `frontend/public/data/*.json` cleanly.',
    answerTe:
      '**8-దశల రోజువారీ SOP (ప్రతిరోజూ రాత్రి 8:00 IST / 14:30 UTC కు GitHub Actions ద్వారా):**\n' +
      '1. **4-స్థాయి డేటా సేకరణ (`src/ingestion.py`):** ముందుగా `data.gov.in` Agmarknet API → తర్వాత Telangana CKAN → తర్వాత కీ అవసరం లేని Telangana DKAN v1 API → చివరగా లోకల్ ఆర్కైవ్, అలాగే 10 యార్డులకు Open-Meteo వర్షపాతం.\n' +
      '2–4. **క్లీనింగ్, EDA & ఫీచర్ ఇంజనీరింగ్:** 8 ప్రాథమిక కాలమ్స్ నుండి 37 ఫీచర్లు (12 ప్రధాన `FEATURE_COLS`) తయారీ.\n' +
      '5–8. **చివరి 30 రోజుల టెస్టింగ్, ఫోర్‌కాస్ట్ & JSON అప్‌డేట్:** `frontend/public/data/*.json` ను అప్‌డేట్ చేసి Vercel ద్వారా తక్షణమే ప్రచురిస్తుంది.',
    followUpsEn: [
      'What are the 37 engineered features?',
      'Why not LSTM, Prophet, or SVR?',
      'What FastAPI endpoints exist?',
    ],
    followUpsTe: [
      '37 ఫీచర్లు మరియు 12 FEATURE_COLS ఏమిటి?',
      'LSTM లేదా Prophet ఎందుకు వాడలేదు?',
      'FastAPI ఎండ్‌పాయింట్లు ఏమిటి?',
    ],
  },
  {
    id: 'why_not_other_models',
    category: 'models',
    titleEn: 'Why NOT LSTM, Prophet, SVR, or Linear Regression?',
    titleTe: 'LSTM, Prophet, SVR లేదా Linear Regression ఎందుకు వాడలేదు?',
    keywords: [
      'lstm',
      'gru',
      'transformer',
      'deep learning',
      'neural',
      'prophet',
      'svr',
      'linear regression',
      'ridge',
      'why not',
      'alternative',
      'pytorch',
      'tensorflow',
    ],
    synonyms: [
      'why not deep learning',
      'why not prophet',
      'why not lstm',
      'why not xgboost',
      'viva model justification',
      'డీప్ లెర్నింగ్ ఎందుకు కాదు',
    ],
    answerEn:
      '**Viva Justification — Why Other Models Were Not Selected as Primary:**\n' +
      '• **Deep Learning (LSTM / GRU / Transformer):** Requires heavy PyTorch/TensorFlow dependencies (hundreds of MBs, slow for 3–4 min daily CI runs and lightweight containers), lacks tree interpretability, and rarely beats bagged/boosted trees on structured tabular data under 100k rows.\n' +
      '• **Facebook Prophet:** Heavy Stan/CmdStan compilation overhead and requires fitting 30+ separate per-series models rather than one global cross-yard tabular model.\n' +
      '• **ARIMA(1,1,1):** Univariate and linear — cannot natively use `arrivals`, `msp_gap_pct`, `rainfall_7d`, or `is_harvest_season`, and trails at `MAE ₹196.42/q`.\n' +
      '• **SVR / Linear Regression:** Agricultural supply–demand and MSP floor anchoring are non-linear; SVR scales poorly ($O(n^2)$–$O(n^3)$) on 76,710 rows.\n' +
      '• **XGBoost (Runner-up):** Best `RMSE (₹239.04/q)`, but Random Forest wins on `MAE (₹159.88/q)` and `Directional Accuracy (81.20% vs 78.31%)`.',
    answerTe:
      '**ఇతర మోడల్స్‌ను ఎందుకు ప్రధాన మోడల్‌గా ఎంచుకోలేదు (Viva సమాధానం):**\n' +
      '• **LSTM / డీప్ లెర్నింగ్:** 100k కంటే తక్కువ టేబులర్ డేటాపై ట్రీ మోడల్స్ కంటే మెరుగైన ఫలితం ఇవ్వదు, పైగా PyTorch/TensorFlow బరువు వల్ల రోజువారీ 3–4 నిమిషాల CI రన్‌కు అనువుగా ఉండదు.\n' +
      '• **Prophet:** Stan కంపైలేషన్ భారం ఎక్కువ, ప్రతి పంట–యార్డ్ జతకు విడిగా 30+ మోడల్స్ ఫిట్ చేయాల్సి ఉంటుంది.\n' +
      '• **ARIMA(1,1,1):** కేవలం గత ధరలనే చూస్తుంది; రాకలు, MSP, వర్షపాతం వంటి ఫీచర్లను తీసుకోలేదు (`MAE ₹196.42`).\n' +
      '• **XGBoost (రన్నర్-అప్):** `RMSE (₹239.04)` లో ముందున్నా, `MAE (₹159.88)` మరియు `Directional Accuracy (81.20%)` లో Random Forest గెలిచింది.',
    route: '/models',
    routeLabelEn: 'Compare All 5 Models',
    routeLabelTe: '5 మోడల్స్‌ను పోల్చండి',
    followUpsEn: [
      'Explain MAE, RMSE, MAPE, MASE, and Directional Accuracy',
      'Show live model metrics table',
      'What are the 12 FEATURE_COLS?',
    ],
    followUpsTe: [
      'MAE, RMSE, MAPE, MASE అర్థం ఏమిటి?',
      'లైవ్ మోడల్ మెట్రిక్స్ పట్టిక చూపించు',
      '12 FEATURE_COLS ఏమిటి?',
    ],
  },
  {
    id: 'metrics_explained',
    category: 'metrics',
    titleEn: 'Evaluation Metrics Explained (MAE, RMSE, MAPE, MASE, DA)',
    titleTe: 'మూల్యాంకన మెట్రిక్స్ వివరణ (MAE, RMSE, MAPE, MASE, DA)',
    keywords: [
      'metric',
      'metrics',
      'meaning',
      'definition',
      'mae',
      'rmse',
      'mape',
      'smape',
      'mase',
      'directional accuracy',
      'explain mae',
      'explain mase',
    ],
    synonyms: [
      'what is mae',
      'what is rmse',
      'what is mase',
      'what is mape',
      'what is directional accuracy',
      'మెట్రిక్స్ అర్థం',
    ],
    answerEn:
      '**How We Evaluate Forecasting Accuracy:**\n' +
      '• **MAE (`₹159.88/q`):** Mean Absolute Error — average error in rupees per quintal.\n' +
      '• **RMSE (`₹245.43/q` RF, `₹239.04/q` XGB):** Root Mean Squared Error — penalizes large outlier spikes more heavily.\n' +
      '• **MAPE (`1.87%`) & SMAPE (`1.89%`):** Scale-free percentage errors, allowing fair comparison across high-price Chilli (`₹12,585/q`) and lower-price Paddy (`₹2,121/q`).\n' +
      '• **MASE (`0.684`):** Mean Absolute Scaled Error — values `< 1.0` prove our model beats the in-sample Naive baseline (`0.684` means ~31.6% better).\n' +
      '• **Directional Accuracy (`81.20%`):** Percentage of days where the model correctly predicts whether price goes **up or down**, critical for **Sell Now vs. Wait**.',
    answerTe:
      '**అంచనా ఖచ్చితత్వం కొలిచే మెట్రిక్స్:**\n' +
      '• **MAE (`₹159.88/q`):** సగటున ప్రతి క్వింటాల్‌కు వచ్చే రూపాయల తేడా.\n' +
      '• **RMSE:** పెద్ద ధరల మార్పులకు ఎక్కువ ప్రాధాన్యం ఇచ్చే లోప కొలత.\n' +
      '• **MAPE (`1.87%`) / SMAPE (`1.89%`):** మిర్చి (`₹12,585`) మరియు వరి (`₹2,121`) వంటి భిన్న ధరల పంటలను శాతంలో పోల్చడానికి ఉపయోగిస్తాము.\n' +
      '• **MASE (`0.684`):** `1.0` కంటే తక్కువ ఉంటే Naive మోడల్ కంటే మెరుగైనదని అర్థం.\n' +
      '• **Directional Accuracy (`81.20%`):** ధర పెరుగుతుందా లేదా తగ్గుతుందా అని సరిగ్గా చెప్పే శాతం.',
    route: '/models',
    routeLabelEn: 'View Metrics Charts',
    routeLabelTe: 'మెట్రిక్స్ చార్టులు చూడండి',
    followUpsEn: [
      'Show live model metrics table',
      'Why did Random Forest win?',
      'What are the commodity price distributions?',
    ],
    followUpsTe: [
      'లైవ్ మోడల్ మెట్రిక్స్ చూపించు',
      'Random Forest ఎందుకు గెలిచింది?',
      'పంటల ధరల పంపిణీ వివరాలు ఏమిటి?',
    ],
  },
  {
    id: 'eda_commodities',
    category: 'eda',
    titleEn: 'Commodity Distributions, Arrivals (Q) & Volatility Findings',
    titleTe: 'పంటల ధరల పంపిణీ, రాకలు (Arrivals Q) & వోలటిలిటీ',
    keywords: [
      'eda',
      'exploratory',
      'arrivals',
      'quintal',
      'quintals',
      'distribution',
      'std dev',
      'volatility',
      'correlation',
      'chilli',
      'turmeric',
      'cotton',
      'maize',
      'paddy',
    ],
    synonyms: [
      'what is arrivals q',
      'what is arrival q',
      'price distribution',
      'most volatile crop',
      'most stable crop',
      'రాకలు',
      'క్వింటాల్',
    ],
    answerEn:
      '**Verified Dataset Distributions (`76,710` cleaned rows, `15,342` per crop) & Arrivals:**\n' +
      '• **Arrivals (Q):** Daily crop quantity brought to the mandi in **Quintals** (`1 quintal = 100 kg`). Higher arrivals increase supply and typically pull modal prices down (`arrivals_lag_1` and `arrivals_lag_7` capture this).\n' +
      '• **Chilli:** Mean `₹12,584.66/q` (Min `₹9,073.99`, Max `₹15,871.04`, Std `₹1,308.08`) — highest price & volatility.\n' +
      '• **Turmeric:** Mean `₹9,134.37/q` (Min `₹6,598.49`, Max `₹11,655.11`, Std `₹950.43`).\n' +
      '• **Cotton:** Mean `₹8,557.89/q` (Min `₹6,111.69`, Max `₹10,821.95`, Std `₹891.19`).\n' +
      '• **Maize:** Mean `₹2,234.88/q` (Min `₹1,532.31`, Max `₹2,912.34`, Std `₹246.58`).\n' +
      '• **Paddy:** Mean `₹2,120.57/q` (Min `₹1,433.55`, Max `₹2,809.51`, Std `₹235.00`) — most stable (anchored by MSP).',
    answerTe:
      '**పంటల ధరల పంపిణీ (76,710 రికార్డులు) & Arrivals (Q):**\n' +
      '• **Arrivals (Q):** ఆ రోజు మార్కెట్‌కు వచ్చిన పంట పరిమాణం **క్వింటాళ్ళలో** (`1 క్వింటాల్ = 100 కిలోలు`). రాకలు పెరిగితే సరఫరా పెరిగి ధరలు తగ్గుతాయి.\n' +
      '• **మిర్చి:** సగటు `₹12,584.66/q` (అత్యధిక హెచ్చుతగ్గులు).\n' +
      '• **పసుపు:** సగటు `₹9,134.37/q`.\n' +
      '• **పత్తి:** సగటు `₹8,557.89/q`.\n' +
      '• **మొక్కజొన్న:** సగటు `₹2,234.88/q`.\n' +
      '• **వరి (Paddy):** సగటు `₹2,120.57/q` (MSP మద్దతు వల్ల అత్యంత స్థిరమైన పంట).',
    route: '/market-comparison',
    routeLabelEn: 'Inspect Yard Arrivals & Prices',
    routeLabelTe: 'మార్కెట్ రాకలు & ధరలు చూడండి',
    followUpsEn: [
      "What is today's Cotton price?",
      'What are the 12 FEATURE_COLS?',
      'Show Turmeric seasonal Kharif vs Rabi',
    ],
    followUpsTe: [
      'ఈరోజు పత్తి ధర ఎంత?',
      '12 FEATURE_COLS ఏమిటి?',
      'పసుపు ఖరీఫ్ vs రబీ ధరలు చూపించు',
    ],
  },
  {
    id: 'features_37_and_msp',
    category: 'features',
    titleEn: '8 Base Columns → 37 Engineered Columns → 12 Model Features',
    titleTe: '8 ప్రాథమిక కాలమ్స్ → 37 ఫీచర్లు → 12 మోడల్ ఫీచర్లు',
    keywords: [
      '37',
      '12',
      'feature_cols',
      'columns',
      'schema',
      'msp_gap_pct',
      'rainfall_7d',
      'is_harvest_season',
      'diwali',
      'holi',
      'festival',
      'modal_price_lag',
      'arrivals_lag',
    ],
    synonyms: [
      'what are the 12 features',
      'dataset schema',
      'base columns',
      'msp gap',
      'ఫీచర్లు',
      'కాలమ్స్',
    ],
    answerEn:
      '**Canonical Schema & Feature Selection (`src/feature_engineering.py` & `daily_pipeline.py`):**\n' +
      '• **8 Base Columns:** `date`, `market_yard`, `commodity`, `variety`, `min_price`, `max_price`, `modal_price`, `arrivals`.\n' +
      '• **37 Engineered Matrix Columns:** Joins Government of India MSP rates (2020–2026), Open-Meteo rainfall (`7d`/`30d` rolling), Kharif/Rabi & Diwali/Holi festival indicators, plus grouped causal lags & rolling stats.\n' +
      '• **12 Core `FEATURE_COLS` Fed to Random Forest:** `modal_price_lag_1`, `modal_price_lag_7`, `modal_price_lag_14`, `modal_price_lag_30`, `arrivals_lag_1`, `arrivals_lag_7`, `modal_price_rolling_mean_7`, `modal_price_rolling_std_7`, `price_volatility_7`, `rainfall_7d`, `msp_gap_pct`, `is_harvest_season`.',
    answerTe:
      '**డేటా స్కీమా & 12 ప్రధాన ఫీచర్లు:**\n' +
      '• **8 ప్రాథమిక కాలమ్స్:** `date`, `market_yard`, `commodity`, `variety`, `min_price`, `max_price`, `modal_price`, `arrivals`.\n' +
      '• **37 ఇంజనీర్డ్ కాలమ్స్:** GoI MSP రేట్లు (2020–2026), Open-Meteo వర్షపాతం, ఖరీఫ్/రబీ & దీపావళి/హోలీ పండుగ సూచికలు.\n' +
      '• **12 `FEATURE_COLS`:** `modal_price_lag_1/7/14/30`, `arrivals_lag_1/7`, `modal_price_rolling_mean_7`, `modal_price_rolling_std_7`, `price_volatility_7`, `rainfall_7d`, `msp_gap_pct`, `is_harvest_season`.',
    followUpsEn: [
      'How is data leakage prevented?',
      'Why did Random Forest win?',
      'Explain the 8-step daily SOP',
    ],
    followUpsTe: [
      'డేటా లీకేజ్ ఎలా నివారిస్తారు?',
      'Random Forest ఎందుకు గెలిచింది?',
      '8-దశల రోజువారీ SOP వివరించండి',
    ],
  },
  {
    id: 'fastapi_endpoints',
    category: 'api',
    titleEn: 'FastAPI REST API Endpoints & Unit Testing',
    titleTe: 'FastAPI REST API ఎండ్‌పాయింట్లు & యూనిట్ టెస్టులు',
    keywords: [
      'fastapi',
      'api',
      'endpoint',
      'endpoints',
      'rest',
      'http',
      'unit test',
      'pytest',
      'tests',
      'docker',
      'render',
      'arbitrage',
      'weather',
    ],
    synonyms: [
      'backend routes',
      'api routes',
      'how many tests',
      'test suite',
      'బ్యాకెండ్ API',
    ],
    answerEn:
      '**FastAPI Backend (`backend/app.py`) & Verification:**\n' +
      '• **10 REST Endpoints:**\n' +
      '  – `GET /` & `GET /api/v1/health` (server status)\n' +
      '  – `GET /api/v1/mandi/latest` (latest yard prices)\n' +
      '  – `GET /api/v1/forecast` (7/14-day ML forecast + 95% bounds)\n' +
      '  – `GET /api/v1/models/metrics` & `GET /api/v1/eda/summary`\n' +
      '  – `POST /api/v1/pipeline/sync` (manual daily pipeline trigger)\n' +
      '  – `POST /api/v1/recommendation` (Sell/Wait net gain)\n' +
      '  – `GET /api/v1/mandi/arbitrage` (Haversine freight-adjusted ranking)\n' +
      '  – `GET /api/v1/weather` (Open-Meteo weather feed)\n' +
      '• **Testing:** Verified with **14 Python unit tests** (`tests/test_data_cleaning.py`, `test_models.py`, `test_recommendation.py`) plus `Dockerfile` support.',
    answerTe:
      '**FastAPI బ్యాకెండ్ (`backend/app.py`) & టెస్టింగ్:**\n' +
      '• **10 REST API ఎండ్‌పాయింట్లు:** `/api/v1/health`, `/api/v1/mandi/latest`, `/api/v1/forecast`, `/api/v1/models/metrics`, `/api/v1/eda/summary`, `/api/v1/pipeline/sync`, `/api/v1/recommendation`, `/api/v1/mandi/arbitrage`, `/api/v1/weather`.\n' +
      '• **యూనిట్ టెస్టులు:** డేటా క్లీనింగ్, మోడల్స్, మరియు రికమెండేషన్ ఇంజిన్‌లపై **14 Python యూనిట్ టెస్టులు** (`tests/`) మరియు `Dockerfile` సపోర్ట్ ఉన్నాయి.',
    followUpsEn: [
      'Why does Vercel serve static JSON instead of calling Render?',
      'How does the Sell/Wait engine work?',
      'Explain the 8-step daily SOP',
    ],
    followUpsTe: [
      'Vercel ఎందుకు స్టాటిక్ JSON ఫైళ్ళను వాడుతుంది?',
      'Sell/Wait ఇంజిన్ ఎలా పనిచేస్తుంది?',
      '8-దశల రోజువారీ SOP వివరించండి',
    ],
  },
];
