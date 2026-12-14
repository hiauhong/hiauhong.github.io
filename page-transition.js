// 同一标签页内切换项目与设备时，先淡出，再在新页面淡入。
(() => {
  const root = document.documentElement;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const key = "homepage-page-transition";

  try {
    if (sessionStorage.getItem(key) === "pending") {
      sessionStorage.removeItem(key);
      if (!reducedMotion.matches) root.classList.add("page-switching");
    }
  } catch {
    // 存储不可用时直接导航。
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (root.classList.contains("page-switching")) {
      requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("page-switching")));
    }

    document.querySelectorAll('.nav a[href="index.html"], .nav a[href="devices.html"]').forEach((link) => {
      link.addEventListener("click", (event) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
            reducedMotion.matches || link.hasAttribute("aria-current")) return;
        try {
          sessionStorage.setItem(key, "pending");
        } catch {
          return;
        }
        event.preventDefault();
        root.classList.add("page-switching");
        setTimeout(() => { window.location.href = link.href; }, 180);
      });
    });
  });

  window.addEventListener("pageshow", (event) => {
    if (event.persisted) root.classList.remove("page-switching");
  });
})();
