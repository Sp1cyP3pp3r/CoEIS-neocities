
// Add data-current to <a> with the link to current document
$(function() {
  function normalizeUrl(url) {
    return url
      .split('#')[0]                    // Remove hash fragments
      .split('?')[0]                    // Remove query parameters
      .replace(/\/index\.html?$/i, '')  // Remove /index.html
      .replace(/\/$/, '');              // Remove trailing slash
  }

  const currentUrl = normalizeUrl(window.location.href);

  $('a').each(function() {
    if (!this.href || this.protocol.startsWith('javascript')) return;

    if (normalizeUrl(this.href) === currentUrl) {
      $(this).attr('data-current', '');
    }
  });
});

// Countdown
$(function() {
  $(".countdown").each(function() {
    const $el = $(this);
    const [day, month, year] = $el.data("date").split(" ");
    const target = new Date(year, month - 1, day).getTime();

    const diff = target - Date.now();
    const days = Math.ceil(diff / 86400000);

    $el.html(days > 0 ? `<span class="countdown-days">${days}</span><span class="countdown-text">Days left</span>` : "<span class='countdown-text'>You're out of Time</span>");
  });
});