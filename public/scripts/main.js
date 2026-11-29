// Add data-current to <a> with the link to current document
$(function () {
  function normalizeUrl(url) {
    return url
      .split("#")[0] // Remove hash fragments
      .split("?")[0] // Remove query parameters
      .replace(/\/index\.html?$/i, "") // Remove /index.html
      .replace(/\/$/, ""); // Remove trailing slash
  }

  const currentUrl = normalizeUrl(window.location.href);

  $("a").each(function () {
    if (!this.href || this.protocol.startsWith("javascript")) return;

    if (normalizeUrl(this.href) === currentUrl) {
      $(this).attr("data-current", "");
    }
  });
});

// Countdown
$(function () {
  $(".countdown").each(function () {
    const $el = $(this);
    const [day, month, year] = $el.data("date").split(" ");
    const target = new Date(year, month - 1, day).getTime();

    const diff = target - Date.now();
    const days = Math.ceil(diff / 86400000);

    $el.html(
      days > 0
        ? `<span class="countdown-days">${days}</span><span class="countdown-text">Days left</span>`
        : "<span class='countdown-text'>You're out of Time</span>",
    );
  });
});

/* ============================================================
   Browser-specific element injection (jQuery)
   - Brave     : detected via navigator.brave.isBrave() (async)
   - Ladybird  : detected via the "Ladybird" token in the UA
   ============================================================ */

$(function () {
  const HTML = {
    brave: "<dialog id='brave-notice' class='browser-notice'><h1>Your browser is homophobic!</h1><p>Brave browser's CEO has used corporate money to fund anti-LGBT political campaigns in the past. <a>Learn more...</a></p><span>This website was built with rainbow, unicorns, Google Chrome<a class='footnote' href='#footnote-brave-chrome'>*</a> and sparkly dark magic. Brave isn't compatible with it—you have to use another browser.<dl hidden='until-found'><dt id='footnote-brave-chrome'>*</dt><dd>Because it has all of the new CSS features.</dd></dl></span><p>They're dishonest about what your privacy means to them, injecting ads and crypto bloatwear right into your face. Brave has set its course. <a>Learn more...</a></p></dialog>",
    ladybird: '<dialog id="ladybird-notice" class="browser-notice">You are browsing with Ladybird.</dialog>'
  };

  function show(key) {
    const el = $(HTML[key]).appendTo("body")[0];
    try { el.showModal ? el.showModal() : el.show(); }
    catch (e) { try { el.show(); } catch (_) {} }
    console.log(key === "brave" ? "Brave" : "Ladybird");
  }

  const normal = () => console.log("Normal");

  if (/Ladybird/i.test(navigator.userAgent)) return show("ladybird");

  if (navigator.brave && typeof navigator.brave.isBrave === "function") {
    return navigator.brave.isBrave().then(b => (b ? show("brave") : normal()), normal);
  }

  normal();
});