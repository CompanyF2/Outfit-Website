(function () {
  "use strict";

  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Header shadow on scroll
  var header = document.querySelector(".site-header");
  if (header) {
    window.addEventListener("scroll", function () {
      header.classList.toggle("scrolled", window.scrollY > 8);
    }, { passive: true });
  }

  // Keep the footer year current
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Hero background video: pause/play control, and no autoplay for visitors
  // who prefer reduced motion.
  var video = document.querySelector(".hero-video");
  var videoBtn = document.querySelector(".video-toggle");
  if (video && videoBtn) {
    var setPaused = function (paused) {
      videoBtn.classList.toggle("is-paused", paused);
      videoBtn.setAttribute("aria-label", paused ? "Play background video" : "Pause background video");
    };
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.removeAttribute("autoplay");
      video.pause();
    }
    setPaused(video.paused);
    videoBtn.hidden = false;
    videoBtn.addEventListener("click", function () {
      if (video.paused) video.play(); else video.pause();
    });
    video.addEventListener("play", function () { setPaused(false); });
    video.addEventListener("pause", function () { setPaused(true); });
  }

  // Activities gallery: filters, and a full-screen viewer for tiles with photos.
  var gallery = document.getElementById("gallery");
  if (gallery) {
    var tiles = Array.prototype.slice.call(gallery.querySelectorAll(".tile"));
    var filters = document.querySelector(".gallery-filters");
    if (filters) {
      filters.hidden = false;
      filters.addEventListener("click", function (ev) {
        var btn = ev.target.closest(".filter");
        if (!btn) return;
        var f = btn.getAttribute("data-filter");
        Array.prototype.forEach.call(filters.querySelectorAll(".filter"), function (b) {
          var on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", String(on));
        });
        tiles.forEach(function (t) {
          t.classList.toggle("is-hidden", f !== "all" && t.getAttribute("data-category") !== f);
        });
      });
    }

    var box = document.getElementById("lightbox");
    var photos = [];
    var current = 0;
    function show(i) {
      var visible = photos.filter(function (p) { return !p.tile.classList.contains("is-hidden"); });
      if (!visible.length) return;
      current = (i + visible.length) % visible.length;
      var p = visible[current];
      box.querySelector("img").src = p.src;
      box.querySelector("img").alt = p.title;
      box.querySelector("figcaption").textContent = p.title;
      box._visible = visible;
    }
    function open(tile) {
      var visible = photos.filter(function (p) { return !p.tile.classList.contains("is-hidden"); });
      var idx = visible.findIndex(function (p) { return p.tile === tile; });
      show(idx < 0 ? 0 : idx);
      if (typeof box.showModal === "function") box.showModal();
    }
    if (box) {
      box.querySelector(".lightbox-close").addEventListener("click", function () { box.close(); });
      box.querySelector(".lightbox-prev").addEventListener("click", function () { show(current - 1); });
      box.querySelector(".lightbox-next").addEventListener("click", function () { show(current + 1); });
      box.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") show(current - 1);
        if (e.key === "ArrowRight") show(current + 1);
      });
      box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
    }

    // A tile becomes clickable only once its photo actually loads.
    tiles.forEach(function (tile) {
      var m = /url\(['"]?([^'")]+)['"]?\)/.exec(tile.getAttribute("style") || "");
      if (!m || !box) return;
      var title = tile.querySelector("h3").textContent;
      var img = new Image();
      img.onload = function () {
        photos.push({ tile: tile, src: m[1], title: title });
        photos.sort(function (a, b) { return tiles.indexOf(a.tile) - tiles.indexOf(b.tile); });
        tile.classList.add("has-photo");
        tile.tabIndex = 0;
        tile.setAttribute("role", "button");
        tile.setAttribute("aria-label", "View photo: " + title);
        tile.addEventListener("click", function () { open(tile); });
        tile.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(tile); }
        });
      };
      img.src = m[1];
    });
  }

  // Fade content in as it scrolls into view. Only content below the first
  // screen is hidden, so nothing flickers on load; without JS everything shows.
  if ("IntersectionObserver" in window) {
    var targets = document.querySelectorAll(
      "main .section .container > *, main .section .about-grid > div > *, .cta-inner > *, .grid > *, .gallery > *"
    );
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });

    document.documentElement.classList.add("js");
    Array.prototype.forEach.call(targets, function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      // Stagger siblings in grids (pillars, team cards)
      var parent = el.parentElement;
      if (parent.classList.contains("grid") || parent.classList.contains("gallery")) {
        el.style.transitionDelay = (Array.prototype.indexOf.call(parent.children, el) % 4) * 0.08 + "s";
      }
      el.classList.add("reveal");
      io.observe(el);
    });
  }
})();
