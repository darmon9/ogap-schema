# Poem Generator

A one-click, single-page poem generator. Press the button, get a new poem —
free verse, a rhyming quatrain, or a haiku, picked at random and assembled
from word banks and templates entirely in the browser. No backend, no API
keys, no build step.

## Run locally

```bash
cd poem-generator
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy as a public website

This repo includes `.github/workflows/deploy-poem-generator.yml`, which
publishes the contents of this folder to GitHub Pages automatically on every
push to `master` that touches `poem-generator/`.

To turn it on (one-time, done by a repo admin):

1. Go to the repository's **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Push to `master` (or re-run the workflow from the **Actions** tab).

Once enabled, the site is published at:
`https://<owner>.github.io/<repo>/`
