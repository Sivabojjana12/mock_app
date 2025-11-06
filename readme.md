Patient Dashboard — Jessica Taylor
---------------------------------
Files:
- index.html
- styles.css
- app.js
- README.md

How to run:
1. Open index.html in a browser (no build step required).
2. In app.js replace:
   - API_BASE with the API base URL from the Postman docs.
   - API_KEY or authorization logic if required.
3. If CORS prevents requests, either:
   - Use Postman to inspect JSON and adapt mapping, OR
   - Run a local mock JSON file and set fetchPatients() to load it for development.

Notes:
- The UI renders only data for Jessica Taylor (per test instructions).
- Chart uses Chart.js CDN; no npm install required.