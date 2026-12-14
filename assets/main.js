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

  // Hamburger menu on mobile.
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("main-nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        btn.setAttribute("aria-label", "Open menu");
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        btn.setAttribute("aria-label", "Open menu");
        btn.focus();
      }
    });
  }

  // Affiliate link slots are placeholders until real tracking links exist.
  // When a real link replaces a slot, give it rel="sponsored nofollow noopener".
  document.querySelectorAll(".aff-slot").forEach(function (el) {
    el.setAttribute("title", "Affiliate link placeholder. Replace with the real tracking link before publishing.");
  });
});
