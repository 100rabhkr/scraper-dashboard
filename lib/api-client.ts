import { ScrapeResponse } from "./types";

export async function scrapeApi<T = unknown>(
  proxyPath: string,
  body: Record<string, unknown>
): Promise<ScrapeResponse<T>> {
  const res = await fetch(`/api/scrape/${proxyPath}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await res.json();

  if (!res.ok && !data?.error) {
    throw new Error(`Request failed with status ${res.status}`);
  }

  return data;
}
