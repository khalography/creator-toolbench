// Creator Toolbench: small enhancements only. The site works fully without JavaScript.
document.addEventListener("DOMContentLoaded", function () {
  // Fill in the current year in the footer.
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Mark external links so readers know they are leaving the site.
  document.querySelectorAll('a[href^="http"]').forEach(function (a) {
    if (a.hostname !== window.location.hostname) {
      a.setAttribute("rel", "noopener");
    }
  });

  // Affiliate link slots are placeholders until real tracking links exist.
  // When a real link replaces a slot, give it rel="sponsored nofollow noopener".
  document.querySelectorAll(".aff-slot").forEach(function (el) {
    el.setAttribute("title", "Affiliate link placeholder. Replace with the real tracking link before publishing.");
  });
});
