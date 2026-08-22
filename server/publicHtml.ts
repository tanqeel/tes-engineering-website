const crawlerPattern =
  /googlebot|bingbot|yandexbot|baiduspider|duckduckbot|slurp|facebookexternalhit|twitterbot|linkedinbot|discordbot|whatsapp|telegrambot|applebot|semrushbot|ahrefsbot|screaming frog/i;

export function isCrawlerRequest(userAgent?: string) {
  return Boolean(userAgent && crawlerPattern.test(userAgent));
}

export function publicAppShell() {
  return `<div class="tes-boot-shell" aria-hidden="true">
    <div class="tes-boot-lockup">
      <img class="tes-boot-logo" src="/manus-storage/tes-header-icon_f8bd32a1.webp" width="80" height="80" alt="" />
      <div class="tes-boot-wordmark">
        <span class="tes-boot-name">TES</span>
        <span class="tes-boot-descriptor">TOP ENGINEERING SOLUTIONS</span>
      </div>
    </div>
  </div>`;
}
