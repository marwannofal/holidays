# 🌍 World Holidays Hub

A premium, full-stack application to explore global public holidays. Featuring a modern **Forest & Sage** UI, automatic holiday grouping, dark mode, and full English/Arabic localization.

Built by **Marwan Nofal** with ❤️.

---

## ✨ Features

### **Backend (FastAPI)**
* **Smart Recognition:** Supports country names, ISO2, and ISO3 codes (e.g., Jordan, JO, JOR).
* **Multi-Year Support:** Fetch holidays for any year from 1900 to 2100.
* **Native Translation:** Direct integration with the `holidays` Python package for translated holiday names.
* **Auto-Docs:** Interactive Swagger UI available at `/swagger` and ReDoc at `/redoc`.

### **Frontend (Tailwind CSS & JS)**
* **Forest & Sage Theme:** A calming, organic aesthetic with a seamless **Dark Mode** toggle.
* **Litepicker Integration:** Interactive date-range selection for precise holiday filtering.
* **Smart Grouping:** Automatically merges consecutive holiday dates (e.g., Eid or Christmas breaks) into single, clean range cards.
* **Full Localization (i18n):**
    * Dynamic **RTL (Right-to-Left)** layout for Arabic support.
    * Localized country names fetched via the `restcountries` API.
    * State persistence for both Language and Theme via `localStorage`.
* **Responsive Design:** Fully optimized for mobile, tablet, and desktop viewing.

---

## 🛠️ Tech Stack

* **Backend:** Python 3.11, FastAPI, Uvicorn, `holidays`, `pycountry`.
* **Frontend:** HTML5, Tailwind CSS, Vanilla JavaScript.
* **Libraries:** [Tom Select](https://tom-select.js.org/) (Searchable Dropdowns), [Litepicker](https://litepicker.com/) (Date Ranges).
* **Deployment:** Docker, Docker Compose, Nginx.

---

## 🚀 Getting Started (Docker)

The easiest way to run the entire stack is using **Docker Compose**.

1.  **Clone the repository** and navigate to the project root.
2.  **Start the services:**
    ```bash
    sudo docker-compose up --build -d
    ```
    *(Note: Use `sudo` if your user is not in the `docker` group).*
3.  **Access the App:**
    * **Frontend:** [http://localhost](http://localhost)
    * **API Docs:** [http://localhost:8000/swagger](http://localhost:8000/swagger)

---

## 📂 Project Structure

```text
world-holidays/
├── docker-compose.yml     # Orchestrates backend and frontend services
├── backend/
│   ├── main.py            # FastAPI Logic & CORS configuration
│   ├── requirements.txt   # Python dependencies
│   └── Dockerfile         # Python environment build
└── frontend/
    ├── index.html         # Tailwind UI, Structure, & Custom CSS
    ├── script.js          # I18n, Grouping Logic, & API Handling
    └── Dockerfile         # Nginx web server build
```

---

## 🔗 API Reference

**Endpoint:** `GET /holidays`

| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `country` | `string` | **Required** | Name, Alpha-2, or Alpha-3 code. |
| `year` | `int` | `2026` | The year to fetch holidays for. |
| `weekday_lang` | `string` | `en` | Language for days and holiday names (`en`/`ar`). |

---

## 👨‍💻 Author

**Marwan Nofal**
* [GitHub](https://github.com/marwannofal)
* [LinkedIn](https://www.linkedin.com/in/marwannofal/)

&copy; 2026 Marwan Nofal. All rights reserved.
