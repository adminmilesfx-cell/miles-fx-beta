# MiLES-FX Early Beta Application Form

Static application form hosted on **GitHub Pages** with a free, zero-branding **Google Sheets** backend via Google Apps Script.

## Setup Instructions

### 1. Set Up the Google Sheets Backend

1. Create a new Google Sheet in [Google Sheets](https://sheets.google.com).
2. In the menu, go to **Extensions → Apps Script**.
3. Delete any default code in the editor and paste the contents of `google-apps-script/Code.gs`.
   - Email notifications are sent to `admin.miles.fx@gmail.com` by default (`SEND_EMAIL_NOTIFICATION = true`). Set this to `false` if you only want rows logged to the sheet.
4. Click **Save** (`Ctrl+S` / `Cmd+S`).
5. Click **Deploy → New deployment**.
   - Click the gear icon next to **Select type** and choose **Web app**.
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
6. Click **Deploy**, authorize the requested permissions when prompted, and copy the **Web app URL**.

### 2. Connect `index.html` to Your Web App

1. Open `index.html` and find `SCRIPT_URL` near the top of the `<script>` tag:
   ```js
   const SCRIPT_URL = "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL";
   ```
2. Replace `"YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL"` with the Web app URL you copied from Apps Script.
3. Ensure `MILES.jpg` is in the repository root alongside `index.html` (if not present, the logo falls back to the hosted image).

### 3. Deploy to GitHub Pages

1. Commit and push your files (`index.html`, `MILES.jpg`, `README.md`, `google-apps-script/Code.gs`) to the `main` branch of your GitHub repository:
   ```bash
   git add .
   git commit -m "Configure MiLES-FX beta form for GitHub Pages and Google Sheets"
   git push origin main
   ```
2. On GitHub, open your repository and go to **Settings → Pages**.
3. Under **Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` and folder `/ (root)`
4. Click **Save**. Your form will be live at `https://<your-username>.github.io/<your-repo>/` within a minute or two.
