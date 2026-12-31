// Content is always visible. Motion is an enhancement, never a loading gate.
function initLanding() {
  const root = document.querySelector<HTMLElement>("[data-landing-page]");
  if (!root || root.dataset.initialized) return;
  root.dataset.initialized = "true";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const animations: Animation[] = [];
  if (
    !reduceMotion.matches &&
    typeof Element.prototype.animate === "function"
  ) {
    root
      .querySelectorAll<HTMLElement>("[data-hero-enter]")
      .forEach((element, index) => {
        animations.push(
          element.animate(
            [
              { opacity: 0, transform: "translateY(8px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            {
              duration: 480,
              delay: index * 55,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              fill: "backwards",
            },
          ),
        );
      });
  }
  const onMotionChange = () => {
    if (reduceMotion.matches)
      animations.forEach((animation) => animation.cancel());
  };
  reduceMotion.addEventListener("change", onMotionChange);

  const menu = document.querySelector<HTMLDetailsElement>(".mobile-menu");
  const summary = menu?.querySelector("summary");
  menu?.querySelectorAll<HTMLAnchorElement>("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.open = false;
      const target = document.querySelector<HTMLElement>(link.hash);
      if (target) {
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
    });
  });
  const onKeydown = (event: KeyboardEvent) => {
    if (event.key === "Escape" && menu?.open) {
      menu.open = false;
      summary?.focus();
    }
  };
  document.addEventListener("keydown", onKeydown);
  const onOutsideClick = (event: MouseEvent) => {
    if (menu?.open && !menu.contains(event.target as Node)) menu.open = false;
  };
  document.addEventListener("click", onOutsideClick);
  const desktop = window.matchMedia("(min-width: 640px)");
  const onDesktopChange = () => {
    if (desktop.matches && menu) menu.open = false;
  };
  desktop.addEventListener("change", onDesktopChange);

  const links = Array.from(
    document.querySelectorAll<HTMLAnchorElement>("[data-section-link]"),
  );
  const linkSections = new Map(
    links.map((link) => [
      link,
      [link.hash.slice(1), ...(link.dataset.sectionAliases?.split(" ") ?? [])],
    ]),
  );
  const sections = Array.from(
    root.querySelectorAll<HTMLElement>("section[id]"),
  );
  let observer: IntersectionObserver | undefined;
  if ("IntersectionObserver" in window) {
    const visible = new Map<string, number>();
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting)
            visible.set(entry.target.id, entry.boundingClientRect.top);
          else visible.delete(entry.target.id);
        });
        const current = Array.from(visible.entries()).sort(
          (a, b) => a[1] - b[1],
        )[0]?.[0];
        links.forEach((link) => {
          if (current && linkSections.get(link)?.includes(current))
            link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer?.observe(section));
  }

  document.addEventListener(
    "astro:before-swap",
    () => {
      animations.forEach((animation) => animation.cancel());
      observer?.disconnect();
      reduceMotion.removeEventListener("change", onMotionChange);
      desktop.removeEventListener("change", onDesktopChange);
      document.removeEventListener("keydown", onKeydown);
      document.removeEventListener("click", onOutsideClick);
    },
    { once: true },
  );
}

if (document.readyState === "loading")
  document.addEventListener("DOMContentLoaded", initLanding, { once: true });
else initLanding();
document.addEventListener("astro:page-load", initLanding);
