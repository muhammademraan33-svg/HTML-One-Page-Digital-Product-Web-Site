# Orlay Pay One-Page Website

This folder is a complete static website package, ready for local testing and GitHub Pages deployment.

## Project Structure

- `index.html`
- `styles.css`
- `script.js`
- `assets/logo-icon.jpg`

## Run Locally

You can run this project with any static server.

### Option 1: Python (recommended)

From this `github-deploy` folder:

```bash
python -m http.server 5500
```

Then open:

- `http://localhost:5500`

### Option 2: VS Code Live Server

1. Open this folder in VS Code/Cursor.
2. Install **Live Server** extension (if not installed).
3. Right-click `index.html` -> **Open with Live Server**.

## Deploy to GitHub Pages

1. Create a new GitHub repository.
2. Upload all files from this `github-deploy` folder to the repository root.
3. In GitHub, go to:
   - `Settings` -> `Pages`
4. Under **Build and deployment**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` (or `master`)
   - **Folder**: `/ (root)`
5. Save and wait 1-2 minutes.
6. Open the generated Pages URL.

## Notes

- This is a pure static stack: HTML + CSS + Vanilla JS.
- No build step is required.
- If style changes do not appear, hard refresh the browser with `Ctrl + F5`.
