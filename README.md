# 🌍 World Holidays API (FastAPI)

A simple and powerful REST API to fetch public holidays for any
supported country using the `holidays` Python package.

Built with FastAPI.

------------------------------------------------------------------------

## 🚀 Features

-   Supports multiple countries (name, ISO2, ISO3)
-   Get holidays for any year (1900 → 2100)
-   Flexible input (US, USA, United States, Jordan)
-   Weekday language support (English / Arabic)
-   Auto-generated Swagger & ReDoc docs

------------------------------------------------------------------------

## 📦 Requirements

Install dependencies:

pip install -r req.txt

Dependencies: - fastapi - uvicorn - holidays - pycountry

------------------------------------------------------------------------

## ▶️ Run the API

uvicorn main:app --reload

Swagger: http://127.0.0.1:8000/swagger

ReDoc: http://127.0.0.1:8000/redoc

------------------------------------------------------------------------

## 🔗 Endpoint

GET /holidays

Query Params: - country (required) - year (default: 2026) - weekday_lang
(en/ar)

------------------------------------------------------------------------

## 📥 Example

GET /holidays?country=Jordan&year=2026&weekday_lang=ar

------------------------------------------------------------------------

## 📤 Response

{ "input": "Jordan", "country_code_alpha2": "JO", "year": 2026,
"holidays": \[ { "date": "2026-01-01", "day_name": "الخميس", "holiday":
"New Year's Day" } \] }

------------------------------------------------------------------------

## 📁 Structure

. ├── main.py ├── req.txt └── README.md

------------------------------------------------------------------------

## 👨‍💻 Author

Marwan Nofal
