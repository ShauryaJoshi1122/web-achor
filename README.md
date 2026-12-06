# Earthin AI Newsroom

A Vercel-ready web interface for preparing Gujarati/Hindi AI news-anchor jobs, paired with a Google Colab SadTalker notebook.

## Deploy the website on Vercel

1. Import this repository: https://github.com/ShauryaJoshi1122/web-achor
2. Keep **Root Directory** as `/` (repository root).
3. Framework Preset: **Other**.
4. Build Command: leave blank.
5. Output Directory: `.`.
6. No environment variables are required. Deploy.

The site is a static HTML application; no backend or API key is required.

## Use the workflow

1. Open the deployed website.
2. Enter a bulletin title, choose Gujarati or Hindi, paste a reviewed script, and select an anchor portrait.
3. Click **Prepare Colab job pack**. Your browser downloads `earthin-news-job.zip`.
4. Open the Colab notebook: https://colab.research.google.com/github/ShauryaJoshi1122/web-achor/blob/main/Earthin_AI_News_Anchor_Colab.ipynb
5. Run the setup and model-download cells. In the anchor upload cell, upload `earthin-news-job.zip`.
6. Continue through the notebook to generate, preview, and download the MP4.

## What this does / does not do

- The website prepares the job ZIP locally in your browser. It does not upload your portrait/script to a server.
- Video rendering happens in your manually started Google Colab session. The website cannot remotely start Colab or keep its GPU alive.
- The notebook is a talking-head prototype, not a full newsroom editor with B-roll, ticker, captions, or automatic publishing.
- SadTalker has older dependencies; compatibility can vary as Colab runtimes change. The notebook has not been GPU-tested in your account.
- Use portraits you own or have permission to use, and disclose synthetic presenter content.

## Project files

- `index.html` — responsive web UI and local ZIP generator.
- `Earthin_AI_News_Anchor_Colab.ipynb` — Colab renderer, updated to accept the web UI's ZIP package.
