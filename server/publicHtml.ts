const crawlerPattern =
  /googlebot|bingbot|yandexbot|baiduspider|duckduckbot|slurp|facebookexternalhit|twitterbot|linkedinbot|discordbot|whatsapp|telegrambot|applebot|semrushbot|ahrefsbot|screaming frog/i;

export function isCrawlerRequest(userAgent?: string) {
  return Boolean(userAgent && crawlerPattern.test(userAgent));
}

export function publicAppShell() {
  return `<div class="tes-boot-shell" role="status" aria-live="polite" aria-label="Loading Top Engineering Solutions"><span class="tes-boot-mark" aria-hidden="true"></span><span class="sr-only">Loading Top Engineering Solutions</span></div>`;
}
