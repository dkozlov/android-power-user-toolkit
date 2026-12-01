# Catalog website

Edit both root README tables in matching order. Regenerate locally with Node.js, no dependencies:

```sh
node scripts/generate-catalog.mjs
node scripts/generate-catalog.mjs --check
python -m http.server 8000 --directory docs
```

Open http://localhost:8000. Commit both READMEs and docs/catalog.js together. No custom GitHub Actions workflow. Publishing: Settings → Pages → Deploy from a branch → master → /docs → Save. GitHub performs its built-in Pages deployment. URL: https://lgg.github.io/android-power-user-toolkit/ once enabled.

The site mirrors all app table entries, including Shizuku in two categories. Upstream metadata review is not device compatibility testing. WINGS V needs a separate privacy/security review; P2 generic apps deferred; Round Sync maintenance infrequent; Syncthing-Fork uses researchxxl instead of archived nel0x.
