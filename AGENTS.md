# Agents Guide — docs-scraper

## Project Overview

This is a Next.js (App Router) utility site that scrapes llms.txt files and concatenates all linked documents into a single markdown file.

## Architecture

- `src/lib/llms-txt.ts` — Core logic: URL resolution, llms.txt parsing, fetching & concatenation.
- `src/app/page.tsx` — Client-side homepage with URL input form, result textarea, and download button.
- `src/app/api/scrape/route.ts` — POST API endpoint used by the homepage form.
- `src/app/[...path]/route.ts` — Catch-all GET route handler that returns raw markdown for direct URL access.

## Conventions

- Use the Next.js App Router (no Pages Router).
- All core scraping logic lives in `src/lib/llms-txt.ts`. Route handlers and pages should stay thin.
- Use `fetch` (built-in) for HTTP requests — no external HTTP libraries.
- Tailwind CSS for styling. Dark theme (gray-950 background).
- TypeScript strict mode.

## Key Behaviors

- If a user provides a bare domain, `/llms.txt` is appended automatically.
- Links in the llms.txt are parsed using the standard markdown link format: `[Title](url)`.
- All linked documents are fetched in parallel via `Promise.allSettled` (partial failures don't block results).
- The catch-all route at `[...path]` reconstructs the URL from path segments and returns `text/markdown`.
