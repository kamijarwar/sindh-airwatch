# Tomorrow’s AQI across Sindh

Each of the 30 cities in the API has a 32-tree random forest in `sindh_forests.json`. The API evaluates one forest per location and serves the result in the forecast card and the matching day of the weekly strip. The old joblib files remain in the repository for comparison.

The input is hourly US AQI from [Open-Meteo](https://open-meteo.com/en/docs/air-quality-api) using CAMS model estimates, not ground observations. Nearby towns can share a grid cell and get identical estimates. The forecast target is the next calendar day's mean in Pakistan time. Current AQI, weather, and days after tomorrow use separate data paths.

## Training and checks

Run `python train_sindh_forests.py` offline with the dependencies in requirements.txt. The training period is 1 October 2025 through 25 December 2026. Only readings through the issue hour are used. Training examples simulate 00:00, 06:00, 12:00, 18:00 and 23:00 PKT. Missing days are skipped.

For evaluation, the last 60 issue dates were held out. Training targets ended before the first validation date. We compared mean absolute error (AQI points) with carrying today's mean so far into tomorrow. The forest improved on that baseline in 19 of 30 cities, including Karachi (13.41 versus 16.10) and Nawabshah (16.09 versus 19.11). Eleven cities had higher error. These are historical tests against modelled AQI, not a guarantee of future performance. The published forests were refit on all available samples after evaluation.

Inspect `/api/place?q=Karachi` for `tomorrow.source` equal to `local_rf`, the correct city, target date, and model version. A missing history or a failed upstream request may leave the prediction unavailable. No model training or model download is needed at server startup.
