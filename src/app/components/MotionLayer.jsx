"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/*
  One motion system for every page, mounted once in the root layout.

  On each page it finds the content inside <main> and tags it, so no page has
  to opt in:
    data-m="title"  h1/h2 rise out of a soft blur
    data-m="item"   children of grids and card rows, staggered one after another
    data-m="img"    large images and videos open from a clip and settle from 1.08x
    data-m="up"     other text, buttons and blocks rise into place
  An IntersectionObserver adds data-in when each one scrolls into view (CSS in
  globals.css under "Motion layer"). Also here:
    - numbers like $148, 1,776 or 98% count up when they appear
    - cards in grids tilt toward the pointer
    - [data-m-scrolltilt] (the hero dashboard) flattens from a 3D tilt as you scroll
    - a thin blue reading-progress bar at the top
  Content already on screen when a page loads is left alone so nothing flashes,
  everything is skipped under prefers-reduced-motion, and the reveal uses the
  individual translate/scale properties so it never fights an element's own
  transform animation (floats, marquees, hovers).
*/

const SKIP = "[data-m-skip], [class*='animation:'], .lp-pop, .lp-marquee, .lp-float, .lp-bob, svg, nav, form, [role='dialog']";
const NUMBER = /^(\$|US\$)?(\d{1,3}(,\d{3})+|\d+)(\.\d+)?(\+|%|x|k|K|M)?$/;

function skipped(el) {
  return !!el.closest(SKIP);
}

const counted = new WeakSet(); // a number inside two revealed parts must count once

function countUp(node) {
  if (counted.has(node)) return;
  counted.add(node);
  const raw = node.nodeValue.trim();
  const m = raw.match(NUMBER);
  if (!m) return;
  const prefix = m[1] || "";
  const decimals = m[4] ? m[4].length - 1 : 0;
  const suffix = m[5] || "";
  const target = parseFloat((m[2] + (m[4] || "")).replace(/,/g, ""));
  if (!isFinite(target) || target === 0) return;
  // Leave step labels ("01") and small plain numbers ("3") as they are
  if (/^0\d/.test(m[2]) || (target < 10 && !prefix && !suffix)) return;
  const useCommas = m[2].includes(",") || target >= 10000;
  const fmt = (v) =>
    prefix +
    (useCommas
      ? v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
      : v.toFixed(decimals)) +
    suffix;
  const start = performance.now();
  const dur = Math.min(1800, 700 + Math.log10(target + 1) * 350);
  node.nodeValue = node.nodeValue.replace(raw, fmt(0));
  let last = fmt(0);
  const step = (t) => {
    const p = Math.min(1, (t - start) / dur);
    const eased = 1 - Math.pow(1 - p, 4);
    const v = p === 1 ? target : target * eased;
    const next = fmt(decimals ? v : Math.round(v));
    node.nodeValue = node.nodeValue.replace(last, next);
    last = next;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function numberNodes(root) {
  const out = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const n = walker.currentNode;
    const t = n.nodeValue.trim();
    if (t && t.length <= 9 && NUMBER.test(t) && !n.parentElement.closest("time, code, a[href^='tel'], [data-m-nocount]")) out.push(n);
  }
  return out;
}

function tag(main, observer) {
  const vh = window.innerHeight;
  const below = (el) => el.getBoundingClientRect().top > vh * 0.92;
  const mark = (el, kind, i = 0) => {
    if (el.dataset.m || skipped(el) || !below(el)) return;
    el.dataset.m = kind;
    el.style.setProperty("--m-i", Math.min(i, 8));
    observer.observe(el);
  };

  // Grids and card rows: stagger their children
  main.querySelectorAll(".grid, ul, ol, [class*='flex-wrap']").forEach((group) => {
    if (skipped(group)) return;
    const kids = [...group.children].filter((k) => k.getBoundingClientRect().height > 40);
    if (kids.length < 2) return;
    kids.forEach((k, i) => {
      mark(k, "item", i);
      const cs = getComputedStyle(k);
      const pos = cs.position;
      if (parseFloat(cs.borderTopLeftRadius) >= 14 && !k.classList.contains("lp-lift") && kids.length <= 12 && (pos === "static" || pos === "relative") && cs.transform === "none") {
        if (pos === "static") k.style.position = "relative";
        k.dataset.mTilt = "";
      }
    });
  });

  main.querySelectorAll("h1, h2").forEach((el) => !el.closest("[data-m]") && mark(el, "title"));

  main.querySelectorAll("img, video, picture").forEach((el) => {
    if (el.closest("[data-m]")) return;
    const r = el.getBoundingClientRect();
    if (r.width >= 280 && r.height >= 160) mark(el.parentElement?.tagName === "PICTURE" ? el.parentElement : el, "img");
  });

  main.querySelectorAll("h3, h4, p, blockquote, table, .m-btn, details").forEach((el) => {
    if (!el.closest("[data-m]")) mark(el, "up");
  });
}

export default function MotionLayer() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const main = document.querySelector("main");
    if (!main) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target;
          el.dataset.in = "";
          observer.unobserve(el);
          numberNodes(el).forEach(countUp);
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
    );

    // Wait a frame so the page has laid out, then tag; re-tag when content
    // arrives later (tabs, lazy sections).
    let raf = requestAnimationFrame(() => tag(main, observer));
    let pending = 0;
    const mo = new MutationObserver(() => {
      clearTimeout(pending);
      pending = setTimeout(() => tag(main, observer), 120);
    });
    mo.observe(main, { childList: true, subtree: true });

    // Pointer tilt for cards
    const onMove = (e) => {
      const card = e.target.closest?.("[data-m-tilt]");
      document.querySelectorAll("[data-m-tilting]").forEach((c) => {
        if (c !== card) {
          delete c.dataset.mTilting;
          c.style.removeProperty("--m-rx");
          c.style.removeProperty("--m-ry");
        }
      });
      if (!card || e.pointerType !== "mouse") return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.dataset.mTilting = "";
      card.style.setProperty("--m-rx", `${(-y * 5).toFixed(2)}deg`);
      card.style.setProperty("--m-ry", `${(x * 6).toFixed(2)}deg`);
      card.style.setProperty("--m-gx", `${((x + 0.5) * 100).toFixed(1)}%`);
      card.style.setProperty("--m-gy", `${((y + 0.5) * 100).toFixed(1)}%`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });

    // Reading progress + hero dashboard tilt, on one scroll loop
    const bar = document.getElementById("m-progress");
    const tilts = [...document.querySelectorAll("[data-m-scrolltilt]")];
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (bar) bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
        tilts.forEach((el) => {
          const p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.7)));
          el.style.setProperty("--m-st", (1 - p).toFixed(3));
        });
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(pending);
      mo.disconnect();
      observer.disconnect();
      document.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  return <div id="m-progress" aria-hidden="true" />;
}
