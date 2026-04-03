from fastapi import FastAPI, Query, HTTPException
import holidays
import pycountry
from datetime import date
from typing import Optional
from fastapi.middleware.cors import CORSMiddleware



app = FastAPI(
    title="World Holidays API",
    description="Get public holidays for any supported country using the `holidays` Python package.",
    version="1.2.0",
    docs_url="/swagger",
    redoc_url="/redoc",
    openapi_url="/openapi.json",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost",
        "http://127.0.0.1",
        "http://0.0.0.0",
    ],
    allow_methods=["*"],
    allow_headers=["*"],
)

def resolve_to_alpha2(user_input: str) -> Optional[str]:
    s = (user_input or "").strip()
    if not s:
        return None

    s_upper = s.upper()

    if len(s_upper) == 2 and s_upper.isalpha():
        return s_upper

    if len(s_upper) == 3 and s_upper.isalpha():
        c = pycountry.countries.get(alpha_3=s_upper)
        return c.alpha_2 if c else None

    c = pycountry.countries.get(name=s)
    if c:
        return c.alpha_2

    try:
        matches = pycountry.countries.search_fuzzy(s)
        if matches:
            return matches[0].alpha_2
    except LookupError:
        return None

    return None


@app.get("/holidays", tags=["Holidays"])
def get_holidays(
    country: str = Query(..., description="Country name or code (US/USA/United States/Jordan/etc.)", examples=["JO", "JOR", "Jordan"]),
    year: int = Query(2026, ge=1900, le=2100, description="Year to fetch holidays for", examples=[2026]),
    weekday_lang: str = Query("en", description="Weekday language: en or ar", examples=["en"]),
):
    alpha2 = resolve_to_alpha2(country)
    if not alpha2:
        raise HTTPException(status_code=400, detail="Could not recognize country. Use name, 2-letter, or 3-letter code.")

    try:
        h = holidays.country_holidays(alpha2, years=[year], language=weekday_lang)
    except Exception:
        raise HTTPException(status_code=400, detail="Country recognized but not supported by holidays package.")

    ar_days = {
        "Monday": "الاثنين",
        "Tuesday": "الثلاثاء",
        "Wednesday": "الأربعاء",
        "Thursday": "الخميس",
        "Friday": "الجمعة",
        "Saturday": "السبت",
        "Sunday": "الأحد",
    }

    items = []
    for day, name in sorted(h.items()):
        # `day` is usually a datetime.date already, but we guard just in case
        d: date = day if isinstance(day, date) else date.fromisoformat(str(day))
        day_name_en = d.strftime("%A")
        day_name = ar_days[day_name_en] if weekday_lang.lower() == "ar" else day_name_en

        items.append({
            "date": d.isoformat(),
            "day_name": day_name,
            "holiday": name
        })

    return {
        "input": country,
        "country_code_alpha2": alpha2,
        "year": year,
        "holidays": items,
    }