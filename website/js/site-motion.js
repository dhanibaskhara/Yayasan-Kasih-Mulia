import Lenis from "https://cdn.jsdelivr.net/npm/lenis@1.3.29/+esm";
import { animate, inView } from "https://cdn.jsdelivr.net/npm/motion@14.14.0/+esm";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

function addLenisStylesheet() {
  if (document.querySelector("link[data-y-km-lenis]")) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = "https://cdn.jsdelivr.net/npm/lenis@1.3.29/dist/lenis.css";
  link.setAttribute("data-y-km-lenis", "");
  document.head.appendChild(link);
}

function initSmoothScroll() {
  if (reduceMotion) return null;
  const lenis = new Lenis({ autoRaf: true, anchors: true, smoothWheel: true, lerp: 0.085, wheelMultiplier: 0.9, touchMultiplier: 1 });
  window.ykmLenis = lenis;
  return lenis;
}

function initMotionCards() {
  if (reduceMotion) return;
  document.querySelectorAll("[data-motion-card]").forEach((card) => {
    try {
      card.style.opacity = "0";
      card.style.transform = "translateY(22px)";
      inView(card, (element) => {
        animate(element, { opacity: [0, 1], y: [22, 0] }, { duration: 0.68, easing: [0.22, 0.8, 0.25, 1] });
        return () => {};
      }, { amount: 0.12, once: true });
      if (canHover) {
        const enter = () => animate(card, { y: -5, scale: 1.012 }, { duration: 0.22, easing: "ease-out" });
        const leave = () => animate(card, { y: 0, scale: 1 }, { duration: 0.28, easing: "ease-out" });
        card.addEventListener("pointerenter", enter);
        card.addEventListener("pointerleave", leave);
        card.addEventListener("focusin", enter);
        card.addEventListener("focusout", leave);
      }
    } catch (error) {
      card.style.opacity = "";
      card.style.transform = "";
      console.warn("YKM card motion skipped:", error);
    }
  });
}

function splitIntoWords(element) {
  if (element.dataset.wordsReady === "true") return [];
  element.setAttribute("aria-label", element.textContent.replace(/\s+/g, " ").trim());
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      if (node.parentElement && node.parentElement.closest("script,style,svg,[data-no-word-reveal]")) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  const words = [];
  nodes.forEach((node) => {
    const fragment = document.createDocumentFragment();
    node.nodeValue.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) { fragment.appendChild(document.createTextNode(part)); return; }
      const mask = document.createElement("span");
      mask.className = "word-mask";
      mask.setAttribute("aria-hidden", "true");
      const inner = document.createElement("span");
      inner.className = "word-mask-inner";
      inner.textContent = part;
      mask.appendChild(inner);
      fragment.appendChild(mask);
      words.push(inner);
    });
    node.parentNode.replaceChild(fragment, node);
  });
  element.dataset.wordsReady = "true";
  return words;
}

async function initGsapWordReveal() {
  if (reduceMotion || !document.body.classList.contains("page-home")) return;
  const [gsapModule, triggerModule] = await Promise.all([
    import("https://cdn.jsdelivr.net/npm/gsap@3.15.0/+esm"),
    import("https://cdn.jsdelivr.net/npm/gsap@3.15.0/ScrollTrigger/+esm")
  ]);
  const gsap = gsapModule.gsap || gsapModule.default;
  const ScrollTrigger = triggerModule.ScrollTrigger || triggerModule.default;
  if (!gsap || !ScrollTrigger) throw new Error("GSAP / ScrollTrigger export unavailable");
  gsap.registerPlugin(ScrollTrigger);
  if (window.ykmLenis) window.ykmLenis.on("scroll", ScrollTrigger.update);
  document.querySelectorAll("[data-word-reveal]").forEach((element) => {
    const words = splitIntoWords(element);
    if (!words.length) return;
    gsap.fromTo(words, { yPercent: 115, opacity: 0 }, {
      yPercent: 0, opacity: 1, duration: 0.72, ease: "power3.out", stagger: 0.035,
      scrollTrigger: { trigger: element, start: "top 86%", once: true }
    });
  });
  window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
}

addLenisStylesheet();
initSmoothScroll();
initMotionCards();
initGsapWordReveal().catch((error) => {
  document.querySelectorAll("[data-word-reveal] .word-mask").forEach((word) => { word.style.overflow = "visible"; });
  console.warn("YKM word reveal unavailable:", error);
});
