# Earthin AI Newsroom

Earthin AI Newsroom prepares Gujarati/Hindi news-anchor jobs and provides server-side controls for Kaggle notebook sessions.

## Deploy on Vercel

1. Import https://github.com/ShauryaJoshi1122/web-achor.
2. Root Directory: repository root (`/`).
3. Framework Preset: **Other**.
4. Build Command: leave blank.
5. Output Directory: `.`.
6. Add the environment variables below before using GPU controls.

### Required Vercel environment variables

| Variable | Purpose |
|---|---|
| `KAGGLE_API_TOKEN` | Kaggle personal API token (KGAT token), used only by the server |
| `EARTHIN_CONTROL_SECRET` | A long, unique password that authorizes Earthin GPU controls |
| `KAGGLE_NOTEBOOK_SLUG` | Your Kaggle notebook in `username/notebook-slug` format |
| `KAGGLE_MACHINE_SHAPE` | GPU machine shape supported and available to your Kaggle account |

Optional: `KAGGLE_DOCKER_IMAGE` if your notebook requires a specific Kaggle image.

**Never put the Kaggle token in frontend code, commit it to GitHub, or expose it as a `NEXT_PUBLIC_` variable.** Set secrets in Vercel Project → Settings → Environment Variables. The browser sends the separate Earthin control password to the same-origin API; the Kaggle token remains server-side.

## Kaggle GPU controls

The **Kaggle GPU session** panel provides:
- Start session: calls Kaggle MCP `create_notebook_session`.
- Stop session: calls `cancel_notebook_session` when a numeric session ID is returned and available in the current browser session.
- Refresh status: calls `get_notebook_session_status`.

Kaggle's MCP endpoint is `https://www.kaggle.com/mcp`. Kaggle documents bearer-token authentication and notebook-session tools at https://www.kaggle.com/docs/mcp.

### Important setup notes

- Create or publish the notebook in your Kaggle account first, then set its full slug in `KAGGLE_NOTEBOOK_SLUG`.
- Choose a valid GPU machine shape for your account and set it as `KAGGLE_MACHINE_SHAPE`. This is deliberately not guessed because machine availability and supported shapes can vary.
- Kaggle's create-session method returns a long-running operation. If its response does not include a numeric `kernel_session_id`, the website can show status but cannot enable its Stop button for that session. You can cancel that session in Kaggle itself.
- Kaggle can queue or reject a GPU session depending on availability, account quota, and platform limits.
- Protect the website/API with a strong `EARTHIN_CONTROL_SECRET`. This initial control panel is a shared-secret gate, not a full multi-user authentication system.

## Current video workflow status

- The story builder still creates `earthin-news-job.zip` locally in the browser.
- Kaggle session Start/Stop/Status controls are implemented as a separate capability.
- **The website does not yet upload the story ZIP to Kaggle, trigger notebook cells, poll render progress, or deliver the MP4 back into the website.** Those are the next integration stage and require a job-transfer/storage mechanism and a notebook worker designed to receive jobs.
- The existing SadTalker notebook was originally written for Colab and has not been verified on Kaggle. It needs a Kaggle-specific adaptation and a real GPU run before it should be treated as production-ready.

## Project files

- `index.html` — responsive story builder and Kaggle control panel.
- `api/kaggle.js` — Vercel serverless endpoint; calls Kaggle MCP with the server-side token.
- `Earthin_AI_News_Anchor_Colab.ipynb` — existing Colab prototype (not a verified Kaggle worker).
- `.env.example` — required environment variable names without credentials.
