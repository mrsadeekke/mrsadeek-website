// Mr Sadeek — Google Reviews & Profiles
// Scroll reveals, animated counters, sticky header shadow, mobile nav.

(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Sticky header shadow ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 10);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      }
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- Animated counters ---------- */
  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-target"), 10) || 0;
    if (reduceMotion || target === 0) {
      el.textContent = String(target);
      return;
    }
    var duration = 1400;
    var start = null;
    function tick(timestamp) {
      if (!start) start = timestamp;
      var progress = Math.min((timestamp - start) / duration, 1);
      // ease-out cubic
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  var counters = document.querySelectorAll(".counter");
  if (!("IntersectionObserver" in window)) {
    counters.forEach(animateCounter);
  } else {
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { counterObserver.observe(el); });
  }

  /* ---------- FAQ: close others when one opens ---------- */
  var faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (item.open) {
        faqItems.forEach(function (other) {
          if (other !== item) other.removeAttribute("open");
        });
      }
    });
  });
})();

/* ---------- Sticky mobile contact bar ---------- */
(function () {
  "use strict";
  try {
    if (sessionStorage.getItem("mb-dismissed") === "1") return;
  } catch (e) { /* storage unavailable; show bar */ }
  var path = window.location.pathname;
  if (path.indexOf("contact.html") !== -1 || path.indexOf("thank-you.html") !== -1) return;
  var prefix = (path.indexOf("/guides/") !== -1 || path.indexOf("/industries/") !== -1 || path.indexOf("/compare/") !== -1) ? "../" : "";
  var bar = document.createElement("div");
  bar.className = "mobile-bar show";
  bar.setAttribute("role", "region");
  bar.setAttribute("aria-label", "Quick contact");
  bar.innerHTML =
    '<a class="mb-primary" href="' + prefix + 'contact.html">Free profile check</a>' +
    '<a class="mb-ghost" href="mailto:mrsadeek.ke@proton.me">Email us</a>' +
    '<button class="mb-close" type="button" aria-label="Dismiss contact bar">&times;</button>';
  document.body.appendChild(bar);
  document.body.classList.add("has-mobile-bar");
  bar.querySelector(".mb-close").addEventListener("click", function () {
    bar.remove();
    document.body.classList.remove("has-mobile-bar");
    try { sessionStorage.setItem("mb-dismissed", "1"); } catch (e) {}
  });
})();
