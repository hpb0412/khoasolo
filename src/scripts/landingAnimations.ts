import { gsap } from "gsap";

let matchMedia: gsap.MatchMedia | undefined;
let hasInitialized = false;

const selectAll = <T extends Element>(selector: string, scope: ParentNode) =>
  Array.from(scope.querySelectorAll<T>(selector));

function resetAnimationState(root: HTMLElement) {
  gsap.set(
    selectAll<HTMLElement>(
      "[data-gsap-hero], [data-gsap-reveal], [data-gsap-child]",
      root,
    ),
    { autoAlpha: 1, clearProps: "transform,opacity,visibility" },
  );
}

function initLandingAnimations() {
  if (hasInitialized) return;

  const root = document.querySelector<HTMLElement>("[data-landing-page]");
  if (!root) return;

  hasInitialized = true;
  matchMedia?.revert();
  matchMedia = gsap.matchMedia();

  matchMedia.add(
    {
      canAnimate: "(prefers-reduced-motion: no-preference)",
      reduceMotion: "(prefers-reduced-motion: reduce)",
    },
    (context) => {
      const { canAnimate, reduceMotion } = context.conditions as {
        canAnimate: boolean;
        reduceMotion: boolean;
      };

      if (reduceMotion || !canAnimate) {
        resetAnimationState(root);
        return;
      }

      gsap.defaults({ duration: 0.7, ease: "power3.out" });

      const heroItems = selectAll<HTMLElement>("[data-gsap-hero]", root);
      const revealItems = selectAll<HTMLElement>("[data-gsap-reveal]", root);
      const staggerGroups = selectAll<HTMLElement>("[data-gsap-stagger]", root);
      const staggerItems = staggerGroups.flatMap((group) =>
        selectAll<HTMLElement>("[data-gsap-child]", group),
      );

      gsap.set([...heroItems, ...revealItems, ...staggerItems], {
        autoAlpha: 0,
        y: 24,
      });

      gsap
        .timeline({ defaults: { duration: 0.75, ease: "power3.out" } })
        .to(heroItems, { autoAlpha: 1, y: 0, stagger: 0.08 })
        .from(
          ".engineer-card",
          { autoAlpha: 0, y: 28, scale: 0.98, duration: 0.85 },
          "-=0.35",
        );

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            const target = entry.target as HTMLElement;
            const items = target.hasAttribute("data-gsap-stagger")
              ? selectAll<HTMLElement>("[data-gsap-child]", target)
              : [target];

            gsap.to(items, {
              autoAlpha: 1,
              y: 0,
              stagger: 0.08,
              clearProps: "transform,opacity,visibility",
            });

            observer.unobserve(target);
          });
        },
        { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
      );

      revealItems.forEach((item) => observer.observe(item));
      staggerGroups.forEach((group) => observer.observe(group));

      gsap.to(".grid-plane", {
        y: -48,
        duration: 24,
        ease: "none",
        repeat: -1,
      });
      gsap.to(".orb-one", {
        x: 10,
        y: -16,
        duration: 6,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
      gsap.to(".orb-two", {
        x: -8,
        y: 12,
        duration: 7,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      return () => {
        observer.disconnect();
      };
    },
  );
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initLandingAnimations, {
    once: true,
  });
} else {
  initLandingAnimations();
}

document.addEventListener("astro:page-load", initLandingAnimations);
document.addEventListener("astro:before-swap", () => {
  hasInitialized = false;
  matchMedia?.revert();
});
