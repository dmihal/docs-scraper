/**
 * Resolves a user-provided URL to an llms.txt URL.
 * If the URL already ends with llms.txt, use it as-is.
 * Otherwise, append /llms.txt to the base domain.
 */
export function resolveLlmsTxtUrl(input: string): string {
  let url = input.trim();
  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    url = "https://" + url;
  }
  if (url.endsWith("/llms.txt")) {
    return url;
  }
  if (url.endsWith("/")) {
    return url + "llms.txt";
  }
  if (!url.includes("llms.txt")) {
    return url + "/llms.txt";
  }
  return url;
}

/**
 * Parses an llms.txt file and extracts all markdown-link URLs.
 * Matches the standard format: `- [Title](url)`
 */
export function parseLinks(llmsTxtContent: string): { title: string; url: string }[] {
  const links: { title: string; url: string }[] = [];
  const linkRegex = /\[([^\]]*)\]\(([^)]+)\)/g;
  let match;
  while ((match = linkRegex.exec(llmsTxtContent)) !== null) {
    links.push({ title: match[1], url: match[2] });
  }
  return links;
}

/**
 * Fetches the llms.txt file, downloads all linked documents,
 * and returns the concatenated markdown content.
 */
export async function fetchAndConcatenate(input: string): Promise<string> {
  const llmsTxtUrl = resolveLlmsTxtUrl(input);

  const llmsResponse = await fetch(llmsTxtUrl);
  if (!llmsResponse.ok) {
    throw new Error(`Failed to fetch llms.txt from ${llmsTxtUrl}: ${llmsResponse.status}`);
  }

  const llmsTxtContent = await llmsResponse.text();
  const links = parseLinks(llmsTxtContent);

  if (links.length === 0) {
    return llmsTxtContent;
  }

  const baseUrl = new URL(llmsTxtUrl);

  const results = await Promise.allSettled(
    links.map(async (link) => {
      const absoluteUrl = new URL(link.url, baseUrl).toString();
      const res = await fetch(absoluteUrl);
      if (!res.ok) {
        return `# ${link.title}\n\n> Failed to fetch: ${absoluteUrl} (${res.status})\n`;
      }
      const text = await res.text();
      return `# ${link.title}\n\n${text}\n`;
    })
  );

  const parts: string[] = [];
  for (const result of results) {
    if (result.status === "fulfilled") {
      parts.push(result.value);
    }
  }

  return parts.join("\n---\n\n");
}
