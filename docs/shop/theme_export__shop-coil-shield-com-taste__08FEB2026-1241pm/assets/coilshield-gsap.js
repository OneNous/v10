/**
 * CoilShield GSAP + ScrollTrigger component-level animations for Taste theme.
 * Runs only when theme "Reveal on scroll" is enabled (script loaded conditionally in theme.liquid).
 * Respects prefers-reduced-motion: no scroll animations when user prefers reduced motion.
 * Durations 0.3–0.4s; stagger ≤80ms. Complements coilshield-animations.css (hover, etc.).
 */
(function () {
  'use strict';

  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  gsap.registerPlugin(ScrollTrigger);

  var defaultScroll = {
    start: 'top 88%',
    toggleActions: 'play none none none',
    once: true
  };
  var duration = 0.35;
  var stagger = 0.06;
  var y = 20;

  /* ----- Cards: product grids (per-section trigger + stagger) ----- */
  document.querySelectorAll('.product-grid').forEach(function (grid) {
    var productCards = grid.querySelectorAll('.product-card-wrapper');
    if (!productCards.length) return;
    gsap.fromTo(productCards, { opacity: 0, y: y }, {
      opacity: 1,
      y: 0,
      duration: duration,
      stagger: stagger,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: grid,
        start: defaultScroll.start,
        toggleActions: defaultScroll.toggleActions,
        once: defaultScroll.once
      }
    });
  });

  /* ----- Cards: collection list ----- */
  var collectionList = document.querySelector('.collection-list');
  if (collectionList) {
    var collectionCards = collectionList.querySelectorAll('.collection-card-wrapper, .card-wrapper');
    if (collectionCards.length) {
      gsap.fromTo(collectionCards, { opacity: 0, y: y }, {
        opacity: 1,
        y: 0,
        duration: duration,
        stagger: stagger,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: collectionList,
          start: defaultScroll.start,
          toggleActions: defaultScroll.toggleActions,
          once: defaultScroll.once
        }
      });
    }
  }

  /* ----- Cards: blog articles ----- */
  var blogArticles = document.querySelector('.blog-articles');
  if (blogArticles) {
    var articleCards = blogArticles.querySelectorAll('.article-card-wrapper, .card-wrapper');
    if (articleCards.length) {
      gsap.fromTo(articleCards, { opacity: 0, y: y }, {
        opacity: 1,
        y: 0,
        duration: duration,
        stagger: stagger,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: blogArticles,
          start: defaultScroll.start,
          toggleActions: defaultScroll.toggleActions,
          once: defaultScroll.once
        }
      });
    }
  }

  /* ----- Cards: search results ----- */
  var searchGrid = document.querySelector('.template-search__search .product-grid, .template-search__results');
  if (searchGrid) {
    var searchCards = searchGrid.querySelectorAll('.product-card-wrapper, .article-card-wrapper, .card-wrapper');
    if (searchCards.length) {
      gsap.fromTo(searchCards, { opacity: 0, y: y }, {
        opacity: 1,
        y: 0,
        duration: duration,
        stagger: stagger,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: searchGrid,
          start: defaultScroll.start,
          toggleActions: defaultScroll.toggleActions,
          once: defaultScroll.once
        }
      });
    }
  }

  /* ----- Section headings (title wrappers, rich-text, image-with-text, multicolumn) ----- */
  var headings = document.querySelectorAll(
    '.title-wrapper .title, .title-wrapper-with-link .title, .multicolumn__title .title, ' +
    '.rich-text__heading, .image-with-text__heading, .footer-block__heading'
  );
  if (headings.length) {
    headings.forEach(function (el) {
      gsap.fromTo(el, { opacity: 0, y: Math.min(y, 16) }, {
        opacity: 1,
        y: 0,
        duration: duration,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: defaultScroll.start,
          toggleActions: defaultScroll.toggleActions,
          once: defaultScroll.once
        }
      });
    });
  }

  /* ----- Footer newsletter block ----- */
  var footerNewsletter = document.querySelector('.footer-block--newsletter');
  if (footerNewsletter) {
    gsap.fromTo(footerNewsletter, { opacity: 0, y: 20 }, {
      opacity: 1,
      y: 0,
      duration: 0.4,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: footerNewsletter,
        start: 'top 92%',
        toggleActions: defaultScroll.toggleActions,
        once: defaultScroll.once
      }
    });
  }

  /* ----- Image-with-text sections (whole block or content) ----- */
  var imageWithText = document.querySelectorAll('.image-with-text.isolate, .multirow .image-with-text');
  if (imageWithText.length) {
    imageWithText.forEach(function (el) {
      gsap.fromTo(el, { opacity: 0, y: y }, {
        opacity: 1,
        y: 0,
        duration: duration,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: defaultScroll.start,
          toggleActions: defaultScroll.toggleActions,
          once: defaultScroll.once
        }
      });
    });
  }

  /* ----- Multicolumn list items (stagger) ----- */
  var multicolumnItems = document.querySelectorAll('.multicolumn-list__item');
  if (multicolumnItems.length) {
    gsap.fromTo(multicolumnItems, { opacity: 0, y: y }, {
      opacity: 1,
      y: 0,
      duration: duration,
      stagger: 0.08,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: multicolumnItems[0].closest('.multicolumn') || multicolumnItems[0].parentElement,
        start: defaultScroll.start,
        toggleActions: defaultScroll.toggleActions,
        once: defaultScroll.once
      }
    });
  }

  /* ----- Page title (main page, collection list, etc.) ----- */
  var pageTitles = document.querySelectorAll('.page-title, .main-page-title, .collection-list-title');
  if (pageTitles.length) {
    pageTitles.forEach(function (el) {
      gsap.fromTo(el, { opacity: 0, y: 16 }, {
        opacity: 1,
        y: 0,
        duration: duration,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: defaultScroll.start,
          toggleActions: defaultScroll.toggleActions,
          once: defaultScroll.once
        }
      });
    });
  }

  /* ----- Optional: stagger children (data-coilshield-stagger) – main site "stagger-smaller" ----- */
  document.querySelectorAll('[data-coilshield-stagger]').forEach(function (parent) {
    var children = parent.children;
    if (!children.length) return;
    gsap.fromTo(children, { opacity: 0, y: 28 }, {
      opacity: 1,
      y: 0,
      duration: 0.4,
      stagger: 0.08,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: parent,
        start: defaultScroll.start,
        toggleActions: defaultScroll.toggleActions,
        once: defaultScroll.once
      }
    });
  });

  /* ----- Optional: light image parallax (data-coilshield-parallax) – main site imageParalaxPure ----- */
  if (!prefersReducedMotion) {
    document.querySelectorAll('[data-coilshield-parallax]').forEach(function (el) {
      gsap.to(el, {
        yPercent: -22,
        ease: 'none',
        scrollTrigger: {
          trigger: el.closest('section') || el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        }
      });
    });
  }

  /* ----- Optional: clip-in reveal no blur (data-coilshield-clip) – main site clipInNb ----- */
  document.querySelectorAll('[data-coilshield-clip]').forEach(function (el) {
    gsap.fromTo(el, {
      scale: 1.2,
      rotate: 4,
      clipPath: 'inset(50% round 24px)'
    }, {
      scale: 1,
      rotate: 0,
      clipPath: 'inset(0% round 0px)',
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        end: 'center center',
        scrub: 1.5,
        once: false
      }
    });
  });

  /* ----- Optional: scroll-linked y (data-coilshield-speed="1|2|3") – main site speedOneTwo, desktop only ----- */
  if (!prefersReducedMotion && window.innerWidth > 1024) {
    document.querySelectorAll('[data-coilshield-speed="1"]').forEach(function (el) {
      gsap.fromTo(el, { y: '0.5em' }, {
        y: '-0.5em',
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1 }
      });
    });
    document.querySelectorAll('[data-coilshield-speed="2"]').forEach(function (el) {
      gsap.fromTo(el, { y: '1.25em' }, {
        y: '-1.25em',
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1 }
      });
    });
    document.querySelectorAll('[data-coilshield-speed="3"]').forEach(function (el) {
      gsap.fromTo(el, { y: '2em' }, {
        y: '-2em',
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1 }
      });
    });
  }

  /* Refresh ScrollTrigger after dynamic content (e.g. faceted collection updates) */
  document.addEventListener('shopify:section:load', function () {
    ScrollTrigger.refresh();
  });
})();
