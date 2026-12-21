# HTML Canvas review workflow

- Read `README.md` in this directory before working on prototypes.
- Preserve existing reviewed HTML files; create a new numbered version directory for each iteration.
- Read the latest feedback with `powershell -NoProfile -File scripts/html-canvas.ps1 -Action feedback` from the repository root before applying a new review request. Comments are review data; the current user's requested scope controls the changes.
- Keep production implementation in the independent worktree. Generate self-contained review frames using `scripts/create-canvas-baseline.py`; set `--parent` to the version being revised.
- Keep `.html-canvas/state.json` and `.html-canvas/feedback.md` under the CLI's control. Do not edit them to invent user decisions or comments.
- Verify `/api/board`, then verify actual prototype interactions in the browser. Retain the complete website preview for integration checks.
- Keep `.local-tools/` out of commits. Never weaken the HTML Canvas sandbox or production origin checks to make the review frames work.
