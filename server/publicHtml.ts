const crawlerPattern =
  /googlebot|bingbot|yandexbot|baiduspider|duckduckbot|slurp|facebookexternalhit|twitterbot|linkedinbot|discordbot|whatsapp|telegrambot|applebot|semrushbot|ahrefsbot|screaming frog/i;

export function isCrawlerRequest(userAgent?: string) {
  return Boolean(userAgent && crawlerPattern.test(userAgent));
}

export function publicAppShell() {
  return `<div class="tes-boot-shell" aria-hidden="true"></div>`;
}
