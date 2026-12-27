"""Next-day mean US AQI, one small random forest per city, evaluated without sklearn."""
from datetime import datetime, timedelta, timezone
from functools import lru_cache
from pathlib import Path
from statistics import fmean
import json
import math
import requests
from place_search import _FALLBACK

AQ_URL = "https://air-quality-api.open-meteo.com/v1/air-quality"
WX_URL = "https://api.open-meteo.com/v1/forecast"
PKT = timezone(timedelta(hours=5))
MODEL_PATH = Path(__file__).with_name("sindh_forests.json")
FORECAST_CITIES = {name: dict(lat=lat, lon=lon) for _, name, _, lat, lon in _FALLBACK[:30]}
FEATS = ["hour", "latest", "today_so_far", "last_6h", "last_24h", "yesterday",
         "last_3_days", "last_week", "season_sin", "season_cos"]
WEATHER_COLS = []  # Retained for the optional Streamlit frontend.


def find_city(place):
    # District names can differ from city names, e.g. Tando Adam and Sanghar.
    name = str(place.get("name", "")).strip().casefold()
    for keys, city, _, _, _ in _FALLBACK[:30]:
        if name == city.casefold() or name in keys:
            return city
    lat, lon = float(place["lat"]), float(place["lon"])
    distance, city = min((math.hypot((lat-c["lat"])*111, (lon-c["lon"])*100), n)
                         for n, c in FORECAST_CITIES.items())
    return city if distance <= (25 if city == "Karachi" else 15) else None


def city_has_forecast(city):
    return city in FORECAST_CITIES


def features(values, midnight, when):
    """Input must end at the issue hour. Exclude later hours and tomorrow."""
    end = midnight + when.hour + 1
    week = values[midnight-168:midnight]
    today = values[midnight:end]
    if len(week) != 168 or len(today) != when.hour+1:
        raise ValueError("Incomplete time series")
    if any(v is None or not math.isfinite(v) for v in week+today):
        raise ValueError("Missing hourly AQI")
    angle = 2*math.pi*when.timetuple().tm_yday/365.25
    return [when.hour, today[-1], fmean(today), fmean(values[end-6:end]),
            fmean(values[end-24:end]), fmean(week[-24:]), fmean(week[-72:]),
            fmean(week), math.sin(angle), math.cos(angle)]


@lru_cache(maxsize=1)
def bundle():
    data = json.loads(MODEL_PATH.read_text(encoding="utf8"))
    if data["features"] != FEATS:
        raise ValueError("Forest input mismatch")
    return data


def predict(trees, x):
    predictions = []
    for tree in trees:
        node = tree
        while isinstance(node, list):
            feature, threshold, left, right = node
            node = left if x[feature] <= threshold else right
        predictions.append(node)
    return fmean(predictions)


def history(lat, lon):
    response = requests.get(AQ_URL, params=dict(latitude=lat, longitude=lon,
        hourly="us_aqi", past_days=8, forecast_days=1, timezone="Asia/Karachi"), timeout=12)
    response.raise_for_status()
    return response.json()["hourly"]


def city_tomorrow(city, lat, lon, include_weather=True):
    if not city_has_forecast(city):
        return None
    point = FORECAST_CITIES[city]
    data = history(point["lat"], point["lon"])
    when = datetime.now(PKT).replace(minute=0, second=0, microsecond=0)
    dates = data["time"]
    values = data["us_aqi"]
    midnight = dates.index(when.strftime("%Y-%m-%dT00:00"))
    x = features(values, midnight, when)
    import struct
    x = struct.unpack("10f", struct.pack("10f", *x))  # Match sklearn float32 inputs.
    model = bundle()["cities"][city]
    estimate = predict(model["trees"], x)
    result = dict(city=city, source="local_rf", model_version=bundle()["version"],
                  target_date=(when.date()+timedelta(days=1)).isoformat(),
                  issued_at=when.isoformat(), today_aqi=round(x[2]),
                  tomorrow_aqi=round(estimate), gain=None, validation_mae=model["mae"],
                  temp_min=None, temp_max=None, rain=None)
    if not include_weather:
        return result
    try:
        r = requests.get(WX_URL, params=dict(latitude=lat, longitude=lon,
            daily="precipitation_probability_max,temperature_2m_max,temperature_2m_min",
            forecast_days=2, timezone="Asia/Karachi"), timeout=7)
        r.raise_for_status()
        daily = r.json()["daily"]
        result.update(rain=daily["precipitation_probability_max"][1],
                      temp_max=round(daily["temperature_2m_max"][1]),
                      temp_min=round(daily["temperature_2m_min"][1]))
    except (requests.RequestException, KeyError, TypeError, ValueError, IndexError):
        pass  # Weather unavailability must not suppress the local AQI estimate.
    return result
