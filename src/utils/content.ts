/**
 * Content utilities
 * Blog and content-related functions
 */

declare global {
  interface Window {
    gsap: any;
    ScrollTrigger: any;
  }
}

// 13 - Update Tag Counts
export function updateTagCounts(
  container: Document | HTMLElement = document,
): void {
  const resourcesListItem = container.querySelectorAll<HTMLElement>(
    ".resources__list-item",
  );
  if (!resourcesListItem.length) return;

  resourcesListItem.forEach((post) => {
    const tags = post.querySelectorAll<HTMLElement>(".blog-tag");
    const tagCount = post.querySelector<HTMLElement>(".tag-count");
    const adjustedCount = Math.max(0, tags.length - 1);
    if (tagCount) {
      tagCount.textContent = adjustedCount.toString();
    }
  });
}

// 24 - Progress Counter Blog
export function progressCounterBlog(
  container: Document | HTMLElement = document,
): void {
  const counter = container.querySelector<HTMLElement>(
    ".blog-progress-counter",
  );
  if (!counter) return;

  const richText = container.querySelector<HTMLElement>(".blog-rich");
  if (!richText) return;

  if (typeof window.gsap === "undefined" || !window.ScrollTrigger) return;

  window.ScrollTrigger.create({
    trigger: richText,
    start: "top top",
    end: "bottom 60%",
    scrub: 1.5,
    onUpdate: (self: any) => {
      counter.textContent = (self.progress * 100).toFixed(0).padStart(2, "0");
    },
  });
}
