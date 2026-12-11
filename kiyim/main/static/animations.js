/* =========================================================
   UyTop Home Finder — front-end animation layer
   Faqat vizual effektlar. Biznes logikaga tegmaydi.
   ========================================================= */
(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;

  /* ---------- Scroll progress + back to top ---------- */
  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.appendChild(progress);

  const toTop = document.createElement("button");
  toTop.type = "button";
  toTop.className = "to-top";
  toTop.setAttribute("aria-label", "Yuqoriga qaytish");
  toTop.innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>';
  document.body.appendChild(toTop);

  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  const header = document.getElementById("siteHeader");
  let scrollTicking = false;

  function syncScrollUi() {
    const y = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle("is-scrolled", y > 14);

    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? Math.min(y / scrollable, 1) : 0;
    progress.style.transform = "scaleX(" + ratio.toFixed(4) + ")";

    toTop.classList.toggle("show", y > 640);
    scrollTicking = false;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(syncScrollUi);
      }
    },
    { passive: true }
  );
  syncScrollUi();

  /* ---------- Scroll reveal ---------- */
  const REVEAL_SELECTOR = [
    ".section-head",
    ".cat-tile",
    ".prop-card",
    ".district-card",
    ".step-card",
    ".review-card",
    ".contact-box",
    ".district-feature-card",
    ".surface-card",
    ".faq-item",
    ".auth-card",
    ".auth-aside",
    ".logout-card",
    ".profile-banner",
    ".profile-stat-card",
    ".profile-tabs",
    ".profile-panel",
    ".detail-gallery-card",
    ".detail-body-box",
    ".detail-side-card",
    ".booking-row",
    ".filter-panel",
    ".empty-box"
  ].join(",");

  const GROUPED = /(properties-grid|steps-grid|reviews-grid|category-tiles|districts-grid|district-feature-grid|profile-stats-row|faq-list|type-chips|deal-pills)/;
  const seen = new WeakSet();
  const supportsReveal = !reduceMotion && "IntersectionObserver" in window;
  let io = null;
  let revealBooted = false;

  function tagReveal(el) {
    if (!el || seen.has(el) || el.dataset.animTagged === "1") return;
    if (el.closest("[hidden]")) return;
    if (revealBooted && el.classList.contains("prop-card")) return;

    seen.add(el);
    el.dataset.animTagged = "1";
    el.classList.add("reveal");

    const parent = el.parentElement;
    let delay = 0;
    if (parent && GROUPED.test(parent.className || "")) {
      const siblings = Array.prototype.filter.call(parent.children, function (child) {
        return child.matches(REVEAL_SELECTOR);
      });
      const index = siblings.indexOf(el);
      if (index > 0) delay = Math.min(index, 8) * 65;
    }
    if (delay) el.style.setProperty("--reveal-delay", delay + "ms");

    io.observe(el);
  }

  function scanReveals(scope) {
    (scope || document).querySelectorAll(REVEAL_SELECTOR).forEach(tagReveal);
  }

  if (supportsReveal) {
    root.classList.add("anim");
    io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -7% 0px" }
    );

    scanReveals();

    const mo = new MutationObserver(function (mutations) {
      let added = false;
      for (let i = 0; i < mutations.length; i += 1) {
        if (mutations[i].addedNodes && mutations[i].addedNodes.length) {
          added = true;
          break;
        }
      }
      if (added) scanReveals();
    });
    mo.observe(document.body, { childList: true, subtree: true });

    window.setTimeout(function () {
      revealBooted = true;
    }, 1800);
  }

  /* ---------- Animated hero counters ---------- */
  if (!reduceMotion) {
    const statNumbers = document.querySelectorAll(".hero-stats .stat-item strong");

    function animateCount(el) {
      if (el.dataset.counted === "1") return;
      el.dataset.counted = "1";

      const original = el.textContent.trim();
      const match = original.match(/([\d\s.,]+)/);
      if (!match) return;

      const raw = match[1].replace(/\s/g, "").replace(",", ".");
      const target = parseFloat(raw);
      if (!isFinite(target) || target === 0) return;

      const suffix = original.slice(match.index + match[0].length).trim();
      const decimals = (raw.split(".")[1] || "").length;
      const duration = 1250;
      const start = performance.now();

      function tick(now) {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const value = (target * eased).toFixed(decimals);
        const suffixText = suffix
          ? /^[%$]/.test(suffix)
            ? suffix
            : " " + suffix
          : "";
        el.textContent = value + suffixText;
        if (p < 1) {
          window.requestAnimationFrame(tick);
        } else {
          el.textContent = original;
        }
      }
      window.requestAnimationFrame(tick);
    }

    const statsBox = document.querySelector(".hero-stats");
    if (statsBox && "IntersectionObserver" in window) {
      const statObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            statNumbers.forEach(animateCount);
            observer.disconnect();
          });
        },
        { threshold: 0.35 }
      );
      statObserver.observe(statsBox);
    } else {
      statNumbers.forEach(animateCount);
    }
  }

  /* ---------- Hero pointer parallax ---------- */
  const hero = document.querySelector(".hero");
  const heroFrame = document.querySelector(".hero-photo-frame");
  const heroCard = document.querySelector(".hero-floating-card");

  if (!reduceMotion && hero && heroFrame) {
    let rafId = null;
    let tx = 0;
    let ty = 0;

    hero.addEventListener(
      "pointermove",
      function (event) {
        if (window.matchMedia("(max-width: 1024px)").matches) return;
        const rect = hero.getBoundingClientRect();
        tx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        ty = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

        if (rafId) return;
        rafId = window.requestAnimationFrame(function () {
          heroFrame.style.transform =
            "translate3d(" +
            (-tx * 6).toFixed(2) +
            "px," +
            (-ty * 6).toFixed(2) +
            "px,0) rotate(" +
            (tx * 0.45).toFixed(2) +
            "deg)";
          if (heroCard) {
            heroCard.style.transform =
              "translate3d(" + (tx * 11).toFixed(2) + "px," + (ty * 8).toFixed(2) + "px,0)";
          }
          rafId = null;
        });
      },
      { passive: true }
    );

    hero.addEventListener("pointerleave", function () {
      heroFrame.style.transform = "";
      if (heroCard) heroCard.style.transform = "";
      tx = 0;
      ty = 0;
    });
  }

  /* ---------- Cursor spotlight on property cards ---------- */
  document.addEventListener(
    "pointermove",
    function (event) {
      const card = event.target.closest(".prop-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", (((event.clientX - rect.left) / rect.width) * 100).toFixed(1) + "%");
      card.style.setProperty("--my", (((event.clientY - rect.top) / rect.height) * 100).toFixed(1) + "%");
    },
    { passive: true }
  );

  /* ---------- Smooth in-page anchors ---------- */
  document.addEventListener("click", function (event) {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const hash = link.getAttribute("href");
    if (!hash || hash === "#") return;
    let target = null;
    try {
      target = document.querySelector(hash);
    } catch (err) {
      target = null;
    }
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  });
})();
