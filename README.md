# DataPulse Studio — CSV Cleaner & Sales Analytics Dashboard

A production-ready, 100% client-side SaaS web application for inspecting, cleaning, and visualizing messy sales CSV files directly in the browser. Built with pure semantic HTML5, modern CSS3, and modular vanilla JavaScript — zero frameworks, zero build step, and zero external chart libraries.

**Privacy-first:** Every file parse, cleaning pass, and chart calculation runs locally in browser memory. Your CSV never leaves your device.

## Key Features

- **Drag-and-Drop CSV Ingestion (RFC-4180 Compliant):** Drop any `.csv` file or click **Upload CSV**. Handles quoted commas, escaped double quotes (`""`), UTF-8 BOM, and mixed line endings. Ships with a realistic 55-row messy e-commerce dataset (`sample-data.csv`) auto-loaded on startup.
- **1-Click Auto-Clean & Reset to Raw:** Toggle effortlessly between the raw dataset and the standardized clean output while watching KPIs, charts, audit logs, and table badges update in real time.
- **Live Executive KPIs:** Real-time calculation of **Total Revenue**, **Total Orders**, **Average Order Value (AOV)**, and **Data Health Score (%)** with deduplication deltas.
- **Interactive Inline SVG Charts:**
  - **Monthly Revenue Trend** vertical bar chart with dynamic nice-step Y-axis ticks, peak month callout, and floating hover tooltips.
  - **Revenue by Category** horizontal bar chart showing revenue totals, percentage share, order counts, and interactive tooltips.
- **Data Cleaning Audit Panel:** Concise before/after breakdown of every automated fix applied (counts and live cell examples).
- **Interactive Data Preview Table:** Sortable columns, pagination (`15` / `30` / `All`), status pills (`Clean`, `Duplicate`, `Missing Field`, `Format Issue`), and highlighted dirty rows prior to cleaning.
- **Filtering & Search:** Filter by Category, Region, full-text Search, and a **Show Issues Only** toggle switch.
- **Export & Print:** One-click **Download Clean CSV** (`Blob` download in RFC-4180 format) and executive **Print Report** (`@media print` landscape layout).

## Automated CSV Cleaning Rules

When **Auto-Clean Data** is clicked, DataPulse Studio executes a deterministic 4-stage pipeline:

| Stage | Detection Rule | Cleaning Action |
| :--- | :--- | :--- |
| **1. Deduplication** | Duplicate `order_id` (case-insensitive) or identical normalized row signature | Keeps first occurrence and removes duplicate rows |
| **2. Whitespace & Casing** | Leading/trailing spaces, repeated internal spaces, inconsistent `category` / `region` casing | Trims and collapses whitespace; applies canonical Title Case (e.g., `"  electronics "` → `"Electronics"`) |
| **3. Currency & Date Normalization** | Currency prefixes/symbols/commas (`"$1,250.00"`, `"USD 749.50"`, `"890"`) and non-ISO dates (`07/08/2026`, `2026/07/19`, `Aug 22, 2026`) | Standardizes amounts to 2-decimal floats (`1250.00`) and dates to ISO `YYYY-MM-DD` (`2026-07-08`) |
| **4. Missing Field Handling** | Blank cells or sentinel values (`null`, `N/A`, `-`) | Assigns transparent defaults (`Unassigned`, `Uncategorized`, `Unknown Customer`, `0.00`) so downstream exports stay valid |

## Project Structure

```text
datapulse-studio/
├── index.html       # Semantic application shell & layout
├── styles.css       # Light-mode Stripe/Linear aesthetic + responsive & print CSS
├── app.js           # RFC-4180 CSV parser/exporter, cleaner, filters & SVG charts
├── sample-data.csv  # Raw 55-row messy sales CSV for download & re-upload testing
├── favicon.svg      # Vector brand mark
└── README.md        # Project documentation
```

## Local Preview

No build or installation required. Serve the root folder with any static server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Deploy to Cloudflare Pages

DataPulse Studio deploys directly to Cloudflare Pages with **zero build step**:

1. Push this directory to a GitHub or GitLab repository (or upload the folder directly in the Cloudflare Dashboard via **Workers & Pages → Create → Pages → Direct Upload**).
2. Configure the build settings:
   - **Framework preset:** `None`
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/` (root)
3. Click **Save and Deploy**. Your dashboard is live globally on Cloudflare's edge network within seconds.
