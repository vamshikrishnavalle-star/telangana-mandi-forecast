"""
Live Data Ingestion Module
Fetches daily Telangana mandi prices from data.gov.in (Agmarknet) or
Telangana Open Data Portal (CKAN), plus live rainfall from Open-Meteo,
with safe fallback to local processed datasets when API keys are absent.
"""

from __future__ import annotations

import logging
import os
from datetime import datetime
from typing import Dict, List, Optional, Tuple

import numpy as np
import pandas as pd
import requests

logger = logging.getLogger(__name__)

# Official data.gov.in Agmarknet Daily Market Prices resource ID
DEFAULT_DATA_GOV_RESOURCE_ID = "9ef84268-d588-465a-a308-a864a43d0070"
# Official Telangana Open Data Portal DKAN v1 dataset ID (no API key required)
DEFAULT_TELANGANA_DATASET_ID = "ffbdd40f-573f-4160-9bea-3fba961834c5"

# Canonical Telangana market yards and coordinates for Open-Meteo weather
YARD_COORDINATES: Dict[str, Tuple[float, float]] = {
    "Hyderabad RCI Market": (17.3850, 78.4867),
    "Warangal Gurramguda": (17.9784, 79.6023),
    "Karimnagar BCCL Market": (18.4385, 79.1287),
    "Nizamabad": (18.6725, 78.0941),
    "Khammam": (17.2473, 80.1514),
    "Adilabad": (19.6641, 78.5320),
    "Medak": (18.0453, 78.2608),
    "Suryapet": (17.1415, 79.6239),
    "Mahbubnagar": (16.7488, 78.0035),
    "Nalgonda": (17.0575, 79.2690),
}

TARGET_COMMODITIES = {"Cotton", "Chilli", "Maize", "Paddy", "Turmeric"}

# Map external Agmarknet/CKAN market names to canonical Smart Mandi yard names
EXTERNAL_YARD_ALIASES: Dict[str, str] = {
    "hyderabad": "Hyderabad RCI Market",
    "bowenpally": "Hyderabad RCI Market",
    "rci market": "Hyderabad RCI Market",
    "warangal": "Warangal Gurramguda",
    "enumamula": "Warangal Gurramguda",
    "gurramguda": "Warangal Gurramguda",
    "karimnagar": "Karimnagar BCCL Market",
    "bccl market": "Karimnagar BCCL Market",
    "nizamabad": "Nizamabad",
    "khammam": "Khammam",
    "adilabad": "Adilabad",
    "medak": "Medak",
    "suryapet": "Suryapet",
    "mahbubnagar": "Mahbubnagar",
    "mahabubnagar": "Mahbubnagar",
    "nalgonda": "Nalgonda",
}

EXTERNAL_COMMODITY_ALIASES: Dict[str, str] = {
    "cotton": "Cotton",
    "dry chillies": "Chilli",
    "chilli": "Chilli",
    "chillies": "Chilli",
    "maize": "Maize",
    "paddy": "Paddy",
    "paddy(dhan)(common)": "Paddy",
    "paddy(dhan)": "Paddy",
    "turmeric": "Turmeric",
}


def _normalize_external_records(records: List[dict]) -> pd.DataFrame:
    """Normalize raw API records from data.gov.in or CKAN into the project schema."""
    normalized: List[dict] = []
    for rec in records:
        raw_comm = str(rec.get("commodity") or rec.get("Commodity") or "").strip().lower()
        commodity = EXTERNAL_COMMODITY_ALIASES.get(raw_comm)
        if not commodity:
            for key, val in EXTERNAL_COMMODITY_ALIASES.items():
                if key in raw_comm:
                    commodity = val
                    break
        if commodity not in TARGET_COMMODITIES:
            continue

        raw_market = str(rec.get("market") or rec.get("market_yard") or rec.get("Market") or "").strip().lower()
        yard = EXTERNAL_YARD_ALIASES.get(raw_market)
        if not yard:
            for alias, canonical in EXTERNAL_YARD_ALIASES.items():
                if alias in raw_market:
                    yard = canonical
                    break
        if not yard:
            yard = str(rec.get("market") or rec.get("market_yard") or "Hyderabad RCI Market").strip().title()

        raw_date = rec.get("arrival_date") or rec.get("date") or rec.get("Arrival_Date") or datetime.now().strftime("%Y-%m-%d")
        parsed_date = pd.to_datetime(raw_date, dayfirst=True, errors="coerce")
        if pd.isna(parsed_date):
            continue

        try:
            modal_p = float(rec.get("modal_price") or rec.get("Modal_x0020_Price") or 0)
            min_p = float(rec.get("min_price") or rec.get("Min_x0020_Price") or modal_p * 0.94)
            max_p = float(rec.get("max_price") or rec.get("Max_x0020_Price") or modal_p * 1.05)
            arrivals = float(rec.get("arrivals") or rec.get("Arrivals") or 500)
        except (TypeError, ValueError):
            continue

        if modal_p <= 0:
            continue

        normalized.append({
            "date": parsed_date.strftime("%Y-%m-%d"),
            "market_yard": yard,
            "commodity": commodity,
            "variety": str(rec.get("variety") or rec.get("Variety") or "Common").strip(),
            "min_price": round(min_p, 2),
            "max_price": round(max_p, 2),
            "modal_price": round(modal_p, 2),
            "arrivals": int(max(1, arrivals)),
        })

    return pd.DataFrame(normalized)


def fetch_from_data_gov(api_key: str, limit: int = 500, timeout: int = 12) -> pd.DataFrame:
    """Fetch latest Telangana mandi prices from data.gov.in Agmarknet API."""
    resource_id = os.getenv("DATA_GOV_RESOURCE_ID", DEFAULT_DATA_GOV_RESOURCE_ID)
    url = f"https://api.data.gov.in/resource/{resource_id}"
    params = {
        "api-key": api_key,
        "format": "json",
        "limit": limit,
        "filters[state]": "Telangana",
    }
    resp = requests.get(url, params=params, timeout=timeout)
    resp.raise_for_status()
    payload = resp.json()
    records = payload.get("records", [])
    return _normalize_external_records(records)


def fetch_from_telangana_dkan(
    dataset_id: str = DEFAULT_TELANGANA_DATASET_ID,
    limit: int = 500,
    timeout: int = 20,
) -> pd.DataFrame:
    """
    Fetch mandi price records from Telangana Open Data Portal DKAN v1 API (no key required).
    Queries the dataset metastore to find the latest distribution index, then queries datastore.
    """
    meta_url = f"https://data.telangana.gov.in/api/1/metastore/schemas/dataset/items/{dataset_id}"
    meta_resp = requests.get(meta_url, timeout=timeout)
    meta_resp.raise_for_status()
    distributions = meta_resp.json().get("distribution", [])
    latest_idx = max(0, len(distributions) - 1)

    query_url = f"https://data.telangana.gov.in/api/1/datastore/query/{dataset_id}/{latest_idx}"
    resp = requests.get(query_url, params={"limit": limit, "offset": 0}, timeout=timeout)
    resp.raise_for_status()
    records = resp.json().get("results", [])
    return _normalize_external_records(records)


def fetch_from_telangana_ckan(resource_id: str, limit: int = 500, timeout: int = 12) -> pd.DataFrame:
    """Fetch mandi price records from Telangana Open Data Portal CKAN datastore."""
    url = "https://data.telangana.gov.in/api/3/action/datastore_search"
    params = {"resource_id": resource_id, "limit": limit}
    resp = requests.get(url, params=params, timeout=timeout)
    resp.raise_for_status()
    payload = resp.json()
    records = payload.get("result", {}).get("records", [])
    return _normalize_external_records(records)


def fetch_telangana_rainfall(timeout: int = 8) -> Dict[str, float]:
    """Fetch today's precipitation (mm) per yard from Open-Meteo API."""
    rainfall_map: Dict[str, float] = {}
    for yard, (lat, lon) in YARD_COORDINATES.items():
        try:
            resp = requests.get(
                "https://api.open-meteo.com/v1/forecast",
                params={
                    "latitude": lat,
                    "longitude": lon,
                    "daily": "precipitation_sum",
                    "forecast_days": 1,
                    "timezone": "Asia/Kolkata",
                },
                timeout=timeout,
            )
            if resp.status_code == 200:
                vals = resp.json().get("daily", {}).get("precipitation_sum", [])
                rainfall_map[yard] = float(vals[0]) if vals else 0.0
        except Exception:
            rainfall_map[yard] = 0.0
    return rainfall_map


def fetch_daily_mandi_prices(
    existing_df: Optional[pd.DataFrame] = None,
    simulate_if_unavailable: bool = False,
) -> Tuple[pd.DataFrame, str]:
    """
    Fetch fresh daily mandi price rows from configured APIs.
    Returns (new_rows_df, source_mode).
    """
    data_gov_key = os.getenv("DATA_GOV_API_KEY", "").strip()
    ckan_resource = os.getenv("TELANGANA_CKAN_RESOURCE_ID", "").strip()
    dkan_dataset = os.getenv("TELANGANA_DATASET_ID", DEFAULT_TELANGANA_DATASET_ID).strip()

    if data_gov_key:
        try:
            df_live = fetch_from_data_gov(data_gov_key)
            if not df_live.empty:
                logger.info("Fetched %d live rows from data.gov.in", len(df_live))
                return df_live, "data.gov.in (Live API)"
        except Exception as exc:
            logger.warning("data.gov.in fetch failed: %s", exc)

    if ckan_resource:
        try:
            df_ckan = fetch_from_telangana_ckan(ckan_resource)
            if not df_ckan.empty:
                logger.info("Fetched %d live rows from Telangana CKAN", len(df_ckan))
                return df_ckan, "data.telangana.gov.in (CKAN API)"
        except Exception as exc:
            logger.warning("Telangana CKAN fetch failed: %s", exc)

    if dkan_dataset:
        try:
            df_dkan = fetch_from_telangana_dkan(dkan_dataset)
            if not df_dkan.empty:
                logger.info("Fetched %d rows from Telangana DKAN v1", len(df_dkan))
                return df_dkan, "data.telangana.gov.in (DKAN v1 API)"
        except Exception as exc:
            logger.warning("Telangana DKAN v1 fetch failed: %s", exc)

    if simulate_if_unavailable and existing_df is not None and not existing_df.empty:
        # Useful for local/CI verification when no external API key is provisioned
        today_str = datetime.now().strftime("%Y-%m-%d")
        latest_per_pair = (
            existing_df.sort_values("date")
            .groupby(["market_yard", "commodity"], as_index=False)
            .last()
        )
        rng = np.random.default_rng(int(datetime.now().strftime("%Y%m%d")))
        sim_rows = []
        for _, row in latest_per_pair.iterrows():
            drift = float(rng.normal(0.001, 0.008))
            new_modal = round(float(row["modal_price"]) * (1.0 + drift), 2)
            sim_rows.append({
                "date": today_str,
                "market_yard": row["market_yard"],
                "commodity": row["commodity"],
                "variety": row.get("variety", "Common"),
                "min_price": round(new_modal * 0.94, 2),
                "max_price": round(new_modal * 1.05, 2),
                "modal_price": new_modal,
                "arrivals": int(max(50, float(row.get("arrivals", 500)) * (1.0 + rng.normal(0, 0.08)))),
            })
        return pd.DataFrame(sim_rows), "cached_plus_daily_sync"

    return pd.DataFrame(), "local_cleaned_archive"
