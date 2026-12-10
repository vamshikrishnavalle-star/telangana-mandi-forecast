export type Crop = 'Cotton' | 'Chilli' | 'Maize' | 'Paddy' | 'Turmeric';
export type Advice = 'Sell Now' | 'Wait';

export interface PricePoint {
  date: string;
  modal: number;
  min: number;
  max: number;
  arrivals: number;
}

export interface ForecastPoint {
  day: number;
  date: string;
  forecast: number;
  lower: number;
  upper: number;
}

export interface ForecastResult {
  crop: Crop;
  yard: string;
  horizon: 7 | 14;
  asOf: string;
  currentPrice: number;
  forecastPrice: number;
  expectedChangePct: number;
  rangeMin: number;
  rangeMax: number;
  confidence: number;
  model: string;
  points: ForecastPoint[];
}

export interface YardSnapshot {
  yard: string;
  price: number;
  change7d: number;
  arrivals: number;
  advice: Advice;
}

export interface ModelMetrics {
  model: string;
  mae: number;
  rmse: number;
  mape: number;
  mase: number;
  directionalAccuracy: number;
}

export interface SeasonalData {
  crop: Crop;
  monthly: { month: number; monthName: string; avgPrice: number }[];
  kharifAvg: number;
  rabiAvg: number;
  discountPct: number;
  yearly: { year: number; avg: number }[];
}

export interface MetaData {
  product: string;
  asOf: string;
  source: string;
  crops: Crop[];
  yards: string[];
  totalRecords: number;
  period: string;
}

const API_BASE_URL: string = (import.meta as any).env?.VITE_API_BASE_URL || '';

async function fetchJsonWithTimeout<T>(url: string, timeoutMs = 3500): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

// Data loaders (prefer live FastAPI when VITE_API_BASE_URL is configured, fallback to static JSON)
export async function loadMeta(): Promise<MetaData> {
  const res = await fetch('./data/meta.json');
  return res.json();
}

export async function loadModels(): Promise<ModelMetrics[]> {
  if (API_BASE_URL) {
    try {
      return await fetchJsonWithTimeout<ModelMetrics[]>(`${API_BASE_URL}/models/metrics`);
    } catch {
      // Fallback to precomputed static JSON
    }
  }
  const res = await fetch('./data/models.json');
  return res.json();
}

export async function loadSnapshot(crop: Crop): Promise<YardSnapshot[]> {
  const res = await fetch(`./data/snapshots/${crop.toLowerCase()}.json`);
  return res.json();
}

export async function loadPriceHistory(crop: Crop, yard: string): Promise<PricePoint[]> {
  const slug = yard.toLowerCase().replace(/ /g, '-');
  const res = await fetch(`./data/prices/${crop.toLowerCase()}-${slug}.json`);
  return res.json();
}

export async function loadForecast(crop: Crop, yard: string, horizon: 7 | 14): Promise<ForecastResult> {
  if (API_BASE_URL) {
    try {
      const params = new URLSearchParams({
        commodity: crop,
        yard,
        horizon: String(horizon),
      });
      const live = await fetchJsonWithTimeout<any>(`${API_BASE_URL}/forecast?${params.toString()}`);
      if (live && Array.isArray(live.forecast) && live.forecast.length > 0) {
        const pts: ForecastPoint[] = live.forecast.map((p: any) => ({
          day: p.day,
          date: p.date,
          forecast: Math.round(p.predicted_price),
          lower: Math.round(p.lower_bound_95),
          upper: Math.round(p.upper_bound_95),
        }));
        const fcVals = pts.map((p) => p.forecast);
        return {
          crop,
          yard,
          horizon,
          asOf: new Date().toISOString().slice(0, 10),
          currentPrice: Math.round(live.current_price),
          forecastPrice: pts[pts.length - 1].forecast,
          expectedChangePct: Number(live.expected_change_pct),
          rangeMin: Math.min(...fcVals),
          rangeMax: Math.max(...fcVals),
          confidence: Number(live.confidence_score || 0.95),
          model: live.model || 'Random Forest',
          points: pts,
        };
      }
    } catch {
      // Fallback to precomputed static JSON
    }
  }
  const slug = yard.toLowerCase().replace(/ /g, '-');
  const res = await fetch(`./data/forecasts/${crop.toLowerCase()}-${slug}-${horizon}.json`);
  return res.json();
}

export async function loadSeasonal(crop: Crop): Promise<SeasonalData> {
  const res = await fetch(`./data/seasonal/${crop.toLowerCase()}.json`);
  return res.json();
}
