# Metadata proof

Work from `guide/` with Node 22.12+ and npm. Run `npm ci`, `npx playwright install chromium`, then `npm test`. For manual checks use `npm start` on 127.0.0.1:4173.

The browser entry is `src/app.js`. Keep presentation in `demo/`, sample inputs in `examples/` and behavioral checks in `tests/`. The build recreates `dist/`. Never edit or commit build output, credentials or user uploads.

Limit guide edits to guide/ and the experience workflow. Do not deploy contracts, request wallet keys or modify upstream program behavior. Test both balanced and invalid splits.

Update the README and capture the real UI with `CAPTURE=1 npm test` after visible changes. Keep relative URLs working under a GitHub Pages project path.
