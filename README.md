# LocalPulse — Local Business Promotion & Market Analytics Portal

A full-stack web application built for **Project-Based Learning (PBL)** to help local businesses manage live store status, showcase products with discounted pricing, generate QR vouchers, and track market analytics.

## Features
- **Shops & Live Status:** Filter shops by locality, category, and live status (`Open Now`, `Closing Soon`, `Closed`), search by shop/product/offer, and update live status in vendor mode.
- **Product Catalog & Reviews:** View shop product catalogs with item images, stock status, original vs. discounted prices, item-level voucher claiming, and customer ratings/reviews.
- **Claimed Vouchers & Redemption Log:** Track all generated `LP-XXXXXX` voucher codes and mark vouchers as `Redeemed` at the counter.
- **Vendor Dashboard:** Log in (`vendor` / `1234`), register new shops, and add/toggle/delete products.
- **Market Analytics:** View live KPIs and Chart.js visualizations for voucher claims by category and shops by locality.

## Tech Stack
- **Frontend:** HTML5, Tailwind CSS, JavaScript, Chart.js
- **Backend:** Node.js, Express, CORS, JSON file persistence (`backend/data.json`)

## How to Run Locally
1. Open Command Prompt or Git Bash inside the `backend` folder:
   ```bash
   cd backend
   npm install
   npm start
