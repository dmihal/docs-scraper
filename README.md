# llms.txt Scraper

A simple Next.js utility that fetches an [llms.txt](https://llmstxt.org) file, downloads all linked documents, and returns a single concatenated markdown file.

## Usage

### Web UI

Visit the homepage, paste a domain or llms.txt URL, and click **Scrape**. The concatenated markdown will appear in a textarea for copying, with a button to download as `.md`.

### Direct URL

Navigate directly to get raw markdown output:

```
https://your-site.com/https://docs.example.com
https://your-site.com/https://docs.example.com/llms.txt
```

The app will auto-append `/llms.txt` if the URL doesn't already include it.

### API

```bash
curl -X POST https://your-site.com/api/scrape \
  -H "Content-Type: application/json" \
  -d '{"url": "https://docs.example.com"}'
```

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## How It Works

1. Resolves the input to an `llms.txt` URL (appends `/llms.txt` if needed)
2. Fetches and parses the `llms.txt` file for markdown links (`[Title](url)`)
3. Downloads all linked documents in parallel
4. Concatenates them with `---` separators and returns the result

## Tech Stack

- **Next.js** (App Router)
- **TypeScript**
- **Tailwind CSS**
