"""Offline training. Run from the repo root. No training on Railway."""
from datetime import datetime, timedelta
from pathlib import Path
import json
import sys
import requests
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from city_forecast import FORECAST_CITIES, AQ_URL, features, FEATS, MODEL_PATH, predict

START, END = "2025-10-01", "2026-12-25"
CACHE = Path(sys.argv[1]) if len(sys.argv)>1 else None


def export(t, i=0):
    if t.children_left[i] < 0:
        return round(float(t.value[i,0,0]), 4)
    return [int(t.feature[i]), float(t.threshold[i]), export(t,t.children_left[i]),
            export(t,t.children_right[i])]


def train(name, point):
    if CACHE:
        hours = json.loads((CACHE/(name+".json")).read_text())["hourly"]
    else:
        r = requests.get(AQ_URL, params=dict(latitude=point["lat"], longitude=point["lon"],
            start_date=START, end_date=END, hourly="us_aqi", timezone="Asia/Karachi"), timeout=60)
        r.raise_for_status()
        hours = r.json()["hourly"]
    values = hours["us_aqi"]
    X, y, dates = [], [], []
    for i in range(168, len(values)-47, 24):
        target = values[i+24:i+48]
        if None in target:
            continue
        for hour in (0, 6, 12, 18, 23):
            when = datetime.fromisoformat(hours["time"][i+hour])
            try:
                row = features(values, i, when)
            except ValueError:
                continue
            X.append(row)
            y.append(np.mean(target))
            dates.append(when.date())
    X, y = np.array(X,dtype=np.float32), np.array(y)
    cutoff = dates[-1]-timedelta(days=59)
    train_idx = np.array([d+timedelta(days=1)<cutoff for d in dates])
    test_idx = np.array([d>=cutoff for d in dates])
    assert sum(train_idx)>1000 and sum(test_idx)>=250
    rf = RandomForestRegressor(n_estimators=32,max_depth=6,min_samples_leaf=8,
                               max_features=0.8,random_state=42,n_jobs=1)
    rf.fit(X[train_idx], y[train_idx])
    mae = np.mean(abs(rf.predict(X[test_idx])-y[test_idx]))
    baseline = np.mean(abs(X[test_idx,2]-y[test_idx]))
    rf.fit(X,y)
    trees = [export(est.tree_) for est in rf.estimators_]
    assert np.max(abs(rf.predict(X[test_idx])-[predict(trees,row) for row in X[test_idx]])) < .001
    print(name, round(mae,2), round(baseline,2),flush=True)
    return dict(mae=round(float(mae),2), persistence_mae=round(float(baseline),2), trees=trees)


if __name__ == "__main__":
    cities = {name:train(name,point) for name,point in FORECAST_CITIES.items()}
    MODEL_PATH.write_text(json.dumps(dict(version="rf-"+END,features=FEATS,cities=cities),
                                     separators=(",",":"),allow_nan=False))
