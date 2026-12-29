// Keevia site: theme toggle, mobile menu, header border on scroll, click-to-load video.
// No tracking. Nothing loads from YouTube until the visitor presses play.
// Apply links from /assets/js/config.js (Dodo checkout, DMG, App Store). Each link also keeps
// its address in the HTML, so it still works if config.js fails to load.
(function () {
  var cfg = window.KEEVIA_CONFIG || {};
  document.querySelectorAll("[data-config-href]").forEach(function (el) {
    var url = cfg[el.getAttribute("data-config-href")];
    if (typeof url === "string" && /^https:\/\//.test(url)) el.setAttribute("href", url);
  });
  // Text values, e.g. data-config-text="licensing.gemma4Commit" on the Acknowledgements page.
  document.querySelectorAll("[data-config-text]").forEach(function (el) {
    var value = el.getAttribute("data-config-text").split(".").reduce(function (o, k) {
      return o && typeof o === "object" ? o[k] : undefined;
    }, cfg);
    if (typeof value === "string" && value.trim()) el.textContent = value;
  });
})();

(function () {
  var root = document.documentElement;

  function currentTheme() {
    var set = root.getAttribute("data-theme");
    if (set) return set;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  var toggle = document.querySelector(".theme-toggle");
  if (toggle) {
    var label = function () {
      toggle.setAttribute("aria-label", currentTheme() === "dark" ? "Switch to light mode" : "Switch to dark mode");
    };
    label();
    toggle.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("keevia-theme", next); } catch (e) {}
      label();
    });
  }

  var menuBtn = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.focus();
      }
    });
  }

  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 8); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // Video tour: swap the poster for YouTube's privacy-enhanced player only when asked.
  var video = document.querySelector(".video[data-video-id]");
  if (video) {
    var playVideo = function () {
      if (video.querySelector("iframe")) return;
      var id = video.getAttribute("data-video-id");
      var frame = document.createElement("iframe");
      frame.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0&playsinline=1";
      frame.title = "Keevia tour video";
      frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      frame.allowFullscreen = true;
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      video.replaceChildren(frame);
      frame.focus();
    };
    var playBtn = video.querySelector(".video-play");
    if (playBtn) playBtn.addEventListener("click", playVideo);
    document.querySelectorAll("[data-play-tour]").forEach(function (link) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        video.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
        playVideo();
      });
    });
  }
})();

// Open a FAQ answer when its link is followed, e.g. /support/#first-index.
(function () {
  function openFromHash() {
    var id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    var el = document.getElementById(id);
    if (el && el.tagName === "DETAILS") {
      el.open = true;
      el.scrollIntoView({ block: "start" });
    }
  }
  window.addEventListener("hashchange", openFromHash);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", openFromHash);
  else openFromHash();
})();
