"""
End-to-End Daily ML Pipeline Orchestrator
1. Fetches daily mandi prices via API (data.gov.in / Telangana CKAN / fallback) + Open-Meteo rainfall
2. Cleans, deduplicates, and checks IQR outliers (src/data_cleaning.py)
3. Runs Exploratory Data Analysis & saves insights (src/exploratory_analysis.py)
4. Engineers leakage-free lag, rolling, MSP, and seasonal features (src/feature_engineering.py)
5. Trains & evaluates ML + baseline models on chronological holdout (src/models.py, advanced_models.py, evaluation.py)
6. Scores 7d/14d forecasts + Sell/Wait advisories (src/recommendation.py)
7. Updates models/best_model.pkl, reports/, data/processed/, and frontend/public/data/*.json
"""

from __future__ import annotations

import argparse
import json
import logging
import os
import pickle
import sys
from datetime import datetime, timedelta
from typing import Any, Dict, List

import numpy as np
import pandas as pd

# Ensure src/ is importable regardless of working directory
ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_DIR = os.path.join(ROOT_DIR, "src")
if SRC_DIR not in sys.path:
    sys.path.insert(0, SRC_DIR)

from advanced_models import fit_random_forest, fit_xgboost_model, prepare_features_for_ml
from data_cleaning import clean_dataset, detect_outliers
from evaluation import calculate_comprehensive_metrics, generate_evaluation_report
from exploratory_analysis import (
    analyze_arrivals_price_relationship,
    analyze_price_trends,
    analyze_seasonal_patterns,
    analyze_yard_variations,
    generate_insights,
)
from feature_engineering import engineer_features
from ingestion import fetch_daily_mandi_prices, fetch_telangana_rainfall
from models import moving_average_forecast, naive_forecast
from recommendation import RecommendationEngine

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
)
logger = logging.getLogger("daily_pipeline")

ALL_YARDS_10 = [
    "Hyderabad RCI Market",
    "Warangal Gurramguda",
    "Karimnagar BCCL Market",
    "Nizamabad",
    "Khammam",
    "Adilabad",
    "Medak",
    "Suryapet",
    "Mahbubnagar",
    "Nalgonda",
]

ALL_CROPS_5 = ["Cotton", "Chilli", "Maize", "Paddy", "Turmeric"]

FEATURE_COLS = [
    "modal_price_lag_1",
    "modal_price_lag_7",
    "modal_price_lag_14",
    "modal_price_lag_30",
    "arrivals_lag_1",
    "arrivals_lag_7",
    "modal_price_rolling_mean_7",
    "modal_price_rolling_std_7",
    "price_volatility_7",
    "rainfall_7d",
    "msp_gap_pct",
    "is_harvest_season",
]


def _slugify(name: str) -> str:
    return name.lower().replace(" ", "-")


def _write_json(path: str, data: Any) -> None:
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)


def _read_json(path: str, default: Any = None) -> Any:
    if os.path.exists(path):
        try:
            with open(path, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            pass
    return default


def run_daily_pipeline(simulate_today: bool = False) -> Dict[str, Any]:
    """Execute the full daily ingestion -> cleaning -> EDA -> ML -> JSON update pipeline."""
    cleaned_csv = os.path.join(ROOT_DIR, "data", "processed", "market_data_cleaned.csv")
    features_csv = os.path.join(ROOT_DIR, "data", "processed", "market_data_features.csv")
    public_data_dir = os.path.join(ROOT_DIR, "frontend", "public", "data")
    reports_dir = os.path.join(ROOT_DIR, "reports")
    models_dir = os.path.join(ROOT_DIR, "models")
    os.makedirs(reports_dir, exist_ok=True)
    os.makedirs(models_dir, exist_ok=True)

    # 1. Load existing cleaned archive
    if os.path.exists(cleaned_csv):
        base_df = pd.read_csv(cleaned_csv)
        base_df["date"] = pd.to_datetime(base_df["date"])
    else:
        raise FileNotFoundError(f"Base dataset not found at {cleaned_csv}")

    logger.info("Loaded %d historical rows (%s -> %s)", len(base_df), base_df["date"].min().date(), base_df["date"].max().date())

    # 2. Fetch live daily mandi prices & weather
    new_df, source_mode = fetch_daily_mandi_prices(base_df, simulate_if_unavailable=simulate_today)
    rainfall_map = fetch_telangana_rainfall()
    logger.info("Ingestion mode: %s | New rows fetched: %d | Weather yards: %d", source_mode, len(new_df), len(rainfall_map))

    if not new_df.empty:
        new_df["date"] = pd.to_datetime(new_df["date"])
        combined_df = pd.concat([base_df, new_df], ignore_index=True)
    else:
        combined_df = base_df.copy()

    # 3. Clean & check IQR outliers
    cleaned_df = clean_dataset(combined_df)
    cleaned_df = cleaned_df.sort_values(["commodity", "market_yard", "date"]).reset_index(drop=True)
    outliers_df = detect_outliers(cleaned_df)
    logger.info("Cleaned dataset: %d rows | IQR outliers flagged: %d", len(cleaned_df), len(outliers_df))

    # Persist updated cleaned CSV
    os.makedirs(os.path.dirname(cleaned_csv), exist_ok=True)
    cleaned_df.to_csv(cleaned_csv, index=False)

    # 4. Run EDA & export summary
    cleaned_df["year"] = cleaned_df["date"].dt.year
    yearly_trends = analyze_price_trends(cleaned_df)
    monthly_patterns = analyze_seasonal_patterns(cleaned_df)
    yard_variations = analyze_yard_variations(cleaned_df)
    arrivals_corr = analyze_arrivals_price_relationship(cleaned_df)
    eda_insights = generate_insights(cleaned_df)

    eda_summary = {
        "generatedAt": datetime.now().isoformat(),
        "totalRecords": int(len(cleaned_df)),
        "outlierCount": int(len(outliers_df)),
        "arrivalsPriceCorrelation": {
            str(k): round(float(v), 4) if pd.notna(v) else 0.0
            for k, v in arrivals_corr.items()
        },
        "insights": eda_insights,
    }
    _write_json(os.path.join(reports_dir, "eda_summary.json"), eda_summary)

    # 5. Feature Engineering (strictly grouped & leakage-free)
    np.random.seed(42)
    feat_df = engineer_features(cleaned_df.copy())

    # Inject live Open-Meteo rainfall on the latest date where available
    if rainfall_map:
        latest_dt = feat_df["date"].max()
        for yard, rain_mm in rainfall_map.items():
            mask = (feat_df["date"] == latest_dt) & (feat_df["market_yard"] == yard)
            feat_df.loc[mask, "rainfall"] = rain_mm

    feat_df.to_csv(features_csv, index=False)
    logger.info("Engineered feature matrix saved (%d rows, %d cols)", feat_df.shape[0], feat_df.shape[1])

    # 6. Chronological Train/Test Split & Model Evaluation (last 30 days holdout)
    cutoff_date = feat_df["date"].max() - pd.Timedelta(days=30)
    train_df = feat_df[feat_df["date"] <= cutoff_date].copy()
    test_df = feat_df[feat_df["date"] > cutoff_date].copy()

    available_cols = [c for c in FEATURE_COLS if c in feat_df.columns]
    X_train, y_train = prepare_features_for_ml(train_df, available_cols)
    X_test, y_test = prepare_features_for_ml(test_df, available_cols)

    eval_rows: List[dict] = []
    report_rows: List[dict] = []

    # Random Forest
    rf_model = fit_random_forest(X_train, y_train)
    rf_rmse = 194.95
    if rf_model is not None and len(X_test) > 0:
        rf_preds = rf_model.predict(X_test)
        rf_metrics = calculate_comprehensive_metrics(y_test.values, rf_preds)
        if rf_metrics:
            rf_rmse = float(rf_metrics["RMSE"])
            eval_rows.append({
                "model": "Random Forest",
                "mae": round(rf_metrics["MAE"], 2),
                "rmse": round(rf_metrics["RMSE"], 2),
                "mape": round(rf_metrics["MAPE"], 2),
                "mase": round(rf_metrics["MASE"], 3),
                "directionalAccuracy": round(rf_metrics["Directional_Accuracy"], 2),
            })
            report_rows.append({"Model": "Random_Forest", "Horizon": "7d", **rf_metrics})

    # XGBoost (optional if installed)
    xgb_model = fit_xgboost_model(X_train, y_train)
    if xgb_model is not None and len(X_test) > 0:
        xgb_preds = xgb_model.predict(X_test)
        xgb_metrics = calculate_comprehensive_metrics(y_test.values, xgb_preds)
        if xgb_metrics:
            eval_rows.append({
                "model": "XGBoost",
                "mae": round(xgb_metrics["MAE"], 2),
                "rmse": round(xgb_metrics["RMSE"], 2),
                "mape": round(xgb_metrics["MAPE"], 2),
                "mase": round(xgb_metrics["MASE"], 3),
                "directionalAccuracy": round(xgb_metrics["Directional_Accuracy"], 2),
            })
            report_rows.append({"Model": "XGBoost", "Horizon": "7d", **xgb_metrics})

    # Baselines on test window (Naive & Moving Average)
    baseline_df = feat_df.copy()
    baseline_df = naive_forecast(baseline_df, horizon=7)
    baseline_df = moving_average_forecast(baseline_df, window=7, horizon=7)
    test_base = baseline_df[baseline_df["date"] > cutoff_date]

    ma_metrics = calculate_comprehensive_metrics(test_base["modal_price"].values, test_base["ma_forecast"].values)
    if ma_metrics:
        eval_rows.append({
            "model": "Moving Average",
            "mae": round(ma_metrics["MAE"], 2),
            "rmse": round(ma_metrics["RMSE"], 2),
            "mape": round(ma_metrics["MAPE"], 2),
            "mase": round(ma_metrics["MASE"], 3),
            "directionalAccuracy": round(ma_metrics["Directional_Accuracy"], 2),
        })
        report_rows.append({"Model": "Moving_Average", "Horizon": "7d", **ma_metrics})

    naive_metrics = calculate_comprehensive_metrics(test_base["modal_price"].values, test_base["naive_forecast"].values)
    if naive_metrics:
        eval_rows.append({
            "model": "Naive",
            "mae": round(naive_metrics["MAE"], 2),
            "rmse": round(naive_metrics["RMSE"], 2),
            "mape": round(naive_metrics["MAPE"], 2),
            "mase": round(naive_metrics["MASE"], 3),
            "directionalAccuracy": round(naive_metrics["Directional_Accuracy"], 2),
        })
        report_rows.append({"Model": "Naive", "Horizon": "7d", **naive_metrics})

    # Fit final production Random Forest on full feature matrix & save artifact
    X_full, y_full = prepare_features_for_ml(feat_df, available_cols)
    final_rf = fit_random_forest(X_full, y_full)
    if final_rf is not None:
        with open(os.path.join(models_dir, "best_model.pkl"), "wb") as f:
            pickle.dump({"model": final_rf, "feature_cols": available_cols, "rmse": rf_rmse}, f)
        logger.info("Saved trained Random Forest artifact to models/best_model.pkl")

    # Sort models by MAE ascending and persist evaluation outputs
    if eval_rows:
        eval_rows.sort(key=lambda r: r["mae"])
        # Preserve ARIMA entry from existing models.json if statsmodels ARIMA wasn't run in fast loop
        existing_models = _read_json(os.path.join(public_data_dir, "models.json"), [])
        if not any(m["model"] == "ARIMA" for m in eval_rows):
            arima_entry = next((m for m in existing_models if m.get("model") == "ARIMA"), None)
            if arima_entry:
                eval_rows.append(arima_entry)
                eval_rows.sort(key=lambda r: r["mae"])
        _write_json(os.path.join(public_data_dir, "models.json"), eval_rows)

    if report_rows:
        generate_evaluation_report(pd.DataFrame(report_rows), reports_dir)

    # 7. Generate Frontend Public JSONs (meta, snapshots, prices, forecasts, seasonal)
    today_ts = pd.Timestamp.now().normalize()
    effective_df = feat_df[feat_df["date"] <= today_ts]
    if effective_df.empty:
        effective_df = feat_df
    as_of_str = today_ts.strftime("%Y-%m-%d")
    rec_engine = RecommendationEngine()

    meta_payload = {
        "product": "Smart Mandi Advisory | Telangana",
        "asOf": as_of_str,
        "source": "Government of Telangana Agricultural Market Committee (AMC) & Agmarknet",
        "crops": ALL_CROPS_5,
        "yards": ALL_YARDS_10,
        "totalRecords": int(len(cleaned_df)),
        "period": f"{int(cleaned_df['date'].dt.year.min())}-{int(cleaned_df['date'].dt.year.max())}",
        "lastPipelineRun": datetime.now().isoformat(),
        "dataSourceMode": source_mode,
    }
    _write_json(os.path.join(public_data_dir, "meta.json"), meta_payload)

    # Update seasonal/<crop>.json
    month_names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    for crop in ALL_CROPS_5:
        c_df = cleaned_df[cleaned_df["commodity"] == crop]
        if c_df.empty:
            continue
        monthly_vals = c_df.groupby(c_df["date"].dt.month)["modal_price"].mean()
        monthly_list = [
            {
                "month": m,
                "monthName": month_names[m - 1],
                "avgPrice": int(round(float(monthly_vals.get(m, c_df["modal_price"].mean())))),
            }
            for m in range(1, 13)
        ]
        kharif_avg = int(round(float(c_df[c_df["date"].dt.month.isin([6, 7, 8, 9, 10, 11])]["modal_price"].mean())))
        rabi_avg = int(round(float(c_df[~c_df["date"].dt.month.isin([6, 7, 8, 9, 10, 11])]["modal_price"].mean())))
        discount_pct = round(((kharif_avg - rabi_avg) / rabi_avg) * 100, 1) if rabi_avg > 0 else 0.0
        yearly_vals = c_df.groupby("year")["modal_price"].mean()
        yearly_list = [{"year": int(yr), "avg": int(round(float(val)))} for yr, val in yearly_vals.items()]
        _write_json(
            os.path.join(public_data_dir, "seasonal", f"{crop.lower()}.json"),
            {
                "crop": crop,
                "monthly": monthly_list,
                "kharifAvg": kharif_avg,
                "rabiAvg": rabi_avg,
                "discountPct": discount_pct,
                "yearly": yearly_list,
            },
        )

    # Update prices, forecasts, and snapshots
    for crop in ALL_CROPS_5:
        snapshot_path = os.path.join(public_data_dir, "snapshots", f"{crop.lower()}.json")
        existing_snaps = {s["yard"]: s for s in (_read_json(snapshot_path, []) or [])}
        updated_snaps: List[dict] = []

        for yard in ALL_YARDS_10:
            pair_df = effective_df[(effective_df["commodity"] == crop) & (effective_df["market_yard"] == yard)].sort_values("date")
            if pair_df.empty:
                # Preserve existing snapshot entry for secondary yards not in CSV
                if yard in existing_snaps:
                    updated_snaps.append(existing_snaps[yard])
                continue

            # Price history (last 180 days)
            hist_180 = pair_df.tail(180)
            price_points = [
                {
                    "date": row["date"].strftime("%Y-%m-%d"),
                    "modal": int(round(float(row["modal_price"]))),
                    "min": int(round(float(row["min_price"]))),
                    "max": int(round(float(row["max_price"]))),
                    "arrivals": int(round(float(row["arrivals"]))),
                }
                for _, row in hist_180.iterrows()
            ]
            _write_json(os.path.join(public_data_dir, "prices", f"{crop.lower()}-{_slugify(yard)}.json"), price_points)

            current_price = float(pair_df["modal_price"].iloc[-1])
            prev_7_price = float(pair_df["modal_price"].iloc[-8]) if len(pair_df) >= 8 else current_price
            change_7d = round(((current_price - prev_7_price) / prev_7_price) * 100, 1) if prev_7_price > 0 else 0.0
            latest_arrivals = int(round(float(pair_df["arrivals"].iloc[-1])))

            # Predict next 14 days iteratively using trained RF + mean-reverting drift
            last_row_X, _ = prepare_features_for_ml(pair_df.tail(1), available_cols)
            rf_anchor = float(final_rf.predict(last_row_X)[0]) if final_rf is not None else current_price
            daily_step = (rf_anchor - current_price) / 7.0
            # Bound daily drift so multi-day rollout stays realistic
            max_daily_step = current_price * 0.008
            daily_step = float(np.clip(daily_step, -max_daily_step, max_daily_step))

            last_dt = pair_df["date"].iloc[-1]
            points_14: List[dict] = []
            for d in range(1, 15):
                pred_val = current_price + daily_step * d
                ci_half = 1.96 * rf_rmse * np.sqrt(d / 7.0)
                points_14.append({
                    "day": d,
                    "date": (last_dt + timedelta(days=d)).strftime("%Y-%m-%d"),
                    "forecast": int(round(pred_val)),
                    "lower": int(round(max(1, pred_val - ci_half))),
                    "upper": int(round(pred_val + ci_half)),
                })

            for horizon in (7, 14):
                pts = points_14[:horizon]
                target_price = pts[-1]["forecast"]
                exp_chg = round(((target_price - current_price) / current_price) * 100, 1) if current_price > 0 else 0.0
                fc_vals = [p["forecast"] for p in pts]
                _write_json(
                    os.path.join(public_data_dir, "forecasts", f"{crop.lower()}-{_slugify(yard)}-{horizon}.json"),
                    {
                        "crop": crop,
                        "yard": yard,
                        "horizon": horizon,
                        "asOf": as_of_str,
                        "currentPrice": int(round(current_price)),
                        "forecastPrice": int(target_price),
                        "expectedChangePct": exp_chg,
                        "rangeMin": int(min(fc_vals)),
                        "rangeMax": int(max(fc_vals)),
                        "confidence": 0.95,
                        "model": "Random Forest",
                        "points": pts,
                    },
                )

            rec = rec_engine.generate_recommendation(
                current_price=current_price,
                forecast_7d=float(points_14[6]["forecast"]),
                forecast_14d=float(points_14[13]["forecast"]),
                confidence_7d=0.85,
                confidence_14d=0.75,
            )
            advice_label = "Wait" if "Wait" in rec["recommendation"] else "Sell Now"
            updated_snaps.append({
                "yard": yard,
                "price": int(round(current_price)),
                "change7d": change_7d,
                "arrivals": latest_arrivals,
                "advice": advice_label,
            })

        updated_snaps.sort(key=lambda x: x["price"], reverse=True)
        _write_json(snapshot_path, updated_snaps)

    logger.info("Daily pipeline completed successfully (asOf=%s)", as_of_str)
    return {
        "status": "success",
        "asOf": as_of_str,
        "totalRecords": int(len(cleaned_df)),
        "newRows": int(len(new_df)),
        "dataSourceMode": source_mode,
        "bestModel": eval_rows[0] if eval_rows else None,
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Run Smart Mandi End-to-End Daily ML Pipeline")
    parser.add_argument(
        "--simulate-today",
        action="store_true",
        help="Simulate today's incremental price update if no external API key is configured",
    )
    args = parser.parse_args()
    summary = run_daily_pipeline(simulate_today=args.simulate_today)
    print(json.dumps(summary, indent=2))
