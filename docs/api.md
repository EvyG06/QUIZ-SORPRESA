
# API usada (Open‑Meteo)

## Geocoding (búsqueda de ciudad)
**GET** `https://geocoding-api.open-meteo.com/v1/search?name=<CITY>&count=5&language=es`


## Pronóstico
**GET** `https://api.open-meteo.com/v1/forecast?latitude=<LAT>&longitude=<LON>&timezone=auto&current=temperature_2m,relative_humidity_2m,weather_code&hourly=temperature_2m&daily=temperature_2m_max,temperature_2m_min,weather_code&forecast_days=3`


