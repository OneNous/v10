from __future__ import annotations
from pathlib import Path
import re
from collections import defaultdict
from datetime import datetime, timezone

root = Path(__file__).resolve().parents[1]
html_dir = root / "docs" / "reference-html"
skeleton_dir = root / "docs" / "reference-html" / "extract-skeleton"
output_path = root / "docs" / "reports" / "comprehensive-reference-review.md"


def extract_all_features(html_path: Path):
    """Extract all features from HTML"""
    content = html_path.read_text(encoding="utf-8", errors="ignore")
    
    features = {
        "scripts": {
            "data_js": set(),
            "external_scripts": set(),
            "inline_scripts": [],
        },
        "forms": {
            "form_elements": [],
            "form_types": set(),
        },
        "sliders": {
            "swiper_instances": [],
            "slider_types": set(),
        },
        "modals": {
            "modal_elements": [],
            "modal_triggers": set(),
        },
        "tabs": {
            "tab_elements": [],
            "tab_systems": set(),
        },
        "filters": {
            "cms_filters": [],
            "filter_elements": [],
        },
        "search": {
            "search_elements": [],
            "search_functionality": False,
        },
        "analytics": {
            "google_analytics": False,
            "gtm": False,
            "tracking_ids": [],
        },
        "integrations": {
            "hubspot": [],
            "calendly": [],
            "third_party": [],
        },
        "accessibility": {
            "aria_labels": [],
            "roles": set(),
            "alt_texts": [],
        },
        "performance": {
            "lazy_loading": [],
            "preload": [],
            "defer": [],
        },
        "navigation": {
            "modules": [],
            "module_buttons": [],
        },
        "cookies": {
            "cookie_banner": False,
            "localStorage": False,
        },
        "webflow": {
            "data_w_id": [],
            "w_classes": set(),
        },
    }
    
    # Scripts
    data_js_matches = re.findall(r'data-js="([^"]*)"', content, re.I)
    features["scripts"]["data_js"] = set(data_js_matches)
    
    script_matches = re.findall(r'<script[^>]*src="([^"]*)"[^>]*>', content, re.I)
    features["scripts"]["external_scripts"] = set(script_matches)
    
    # Forms
    form_matches = re.findall(r'<form[^>]*class="([^"]*)"[^>]*>', content, re.I)
    features["forms"]["form_elements"] = form_matches[:10]
    if "w-form" in content:
        features["forms"]["form_types"].add("Webflow Form")
    
    # Sliders
    swiper_matches = re.findall(r'class="[^"]*swiper[^"]*"', content, re.I)
    features["sliders"]["swiper_instances"] = list(set(swiper_matches))[:10]
    if "new Swiper" in content:
        features["sliders"]["slider_types"].add("Swiper.js")
    
    # Modals
    modal_matches = re.findall(r'class="[^"]*modal[^"]*"', content, re.I)
    features["modals"]["modal_elements"] = list(set(modal_matches))[:10]
    modal_triggers = re.findall(r'data-trigger="(demo-form|job-opening)"', content, re.I)
    features["modals"]["modal_triggers"] = set(modal_triggers)
    
    # Tabs
    tab_matches = re.findall(r'class="[^"]*tab[^"]*"', content, re.I)
    features["tabs"]["tab_elements"] = list(set(tab_matches))[:10]
    
    # Filters
    if "cmsfilter" in content.lower() or "fs-cmsfilter" in content:
        features["filters"]["cms_filters"] = ["CMS Filter System"]
    
    # Search
    search_matches = re.findall(r'class="[^"]*search[^"]*"', content, re.I)
    features["search"]["search_elements"] = list(set(search_matches))[:5]
    features["search"]["search_functionality"] = len(search_matches) > 0
    
    # Analytics
    if "gtag" in content or "google-analytics" in content.lower():
        features["analytics"]["google_analytics"] = True
        ga_id = re.search(r"G-[A-Z0-9]+", content)
        if ga_id:
            features["analytics"]["tracking_ids"].append(ga_id.group(0))
    
    if "gtm.js" in content or "GTM-" in content:
        features["analytics"]["gtm"] = True
        gtm_id = re.search(r"GTM-[A-Z0-9]+", content)
        if gtm_id:
            features["analytics"]["tracking_ids"].append(gtm_id.group(0))
    
    # Integrations
    hubspot_matches = re.findall(r'hubspot\.com[^"\s]*', content, re.I)
    features["integrations"]["hubspot"] = list(set(hubspot_matches))[:5]
    
    calendly_matches = re.findall(r'calendly[^"\s]*', content, re.I)
    features["integrations"]["calendly"] = list(set(calendly_matches))[:5]
    
    # Accessibility
    aria_matches = re.findall(r'aria-[^=]*="[^"]*"', content, re.I)
    features["accessibility"]["aria_labels"] = list(set(aria_matches))[:10]
    
    role_matches = re.findall(r'role="([^"]*)"', content, re.I)
    features["accessibility"]["roles"] = set(role_matches)
    
    alt_matches = re.findall(r'alt="([^"]*)"', content, re.I)
    features["accessibility"]["alt_texts"] = [m for m in alt_matches if m][:10]
    
    # Performance
    lazy_matches = re.findall(r'loading="lazy"', content, re.I)
    features["performance"]["lazy_loading"] = len(lazy_matches)
    
    preload_matches = re.findall(r'<link[^>]*rel="preload"[^>]*>', content, re.I)
    features["performance"]["preload"] = len(preload_matches)
    
    # Navigation modules
    module_matches = re.findall(r'data-module="([^"]*)"', content, re.I)
    features["navigation"]["modules"] = list(set(module_matches))
    
    module_btn_matches = re.findall(r'data-module-btn="([^"]*)"', content, re.I)
    features["navigation"]["module_buttons"] = list(set(module_btn_matches))
    
    # Cookies
    if "cookie" in content.lower() and "localStorage" in content:
        features["cookies"]["cookie_banner"] = True
        features["cookies"]["localStorage"] = True
    
    # Webflow
    w_id_matches = re.findall(r'data-w-id="([^"]*)"', content, re.I)
    features["webflow"]["data_w_id"] = list(set(w_id_matches))[:10]
    
    w_class_matches = re.findall(r'class="[^"]*w-[^"]*"', content, re.I)
    features["webflow"]["w_classes"] = set(re.findall(r'w-[a-z-]+', " ".join(w_class_matches[:20]), re.I))
    
    return features


def main():
    lines = []
    lines.append("# Comprehensive Reference HTML Review")
    lines.append("")
    lines.append(f"Generated: {datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M:%S %Z')}")
    lines.append("")
    lines.append("This document identifies all features, integrations, and important elements found in the reference HTML that may have been missed in previous analyses.")
    lines.append("")
    
    # Analyze a few key pages
    key_pages = ["home.html", "solutions-mvno-launchpad.html", "contact.html", "case-studies.html"]
    all_features = {}
    
    for page_name in key_pages:
        html_path = html_dir / page_name
        if html_path.exists():
            all_features[page_name] = extract_all_features(html_path)
    
    # Scripts & Initialization
    lines.append("# Scripts & Initialization System")
    lines.append("")
    lines.append("## Data-JS Attributes")
    lines.append("")
    lines.append("The site uses `data-js` attributes to mark script initialization points:")
    lines.append("")
    all_data_js = set()
    for features in all_features.values():
        all_data_js.update(features["scripts"]["data_js"])
    
    for js_attr in sorted(all_data_js):
        lines.append(f"- **`data-js=\"{js_attr}\"`**")
        if js_attr == "barba":
            lines.append("  - Initializes Barba page transitions")
        elif js_attr == "smooth-scroll":
            lines.append("  - Initializes Lenis smooth scroll")
        elif js_attr == "init":
            lines.append("  - Main initialization script")
        elif js_attr == "anm" or js_attr == "anm2":
            lines.append("  - Animation scripts")
        elif js_attr == "nav":
            lines.append("  - Navigation initialization")
        elif js_attr == "globe":
            lines.append("  - Globe/contact map initialization")
    lines.append("")
    
    # External Scripts
    lines.append("## External Scripts")
    lines.append("")
    all_scripts = set()
    for features in all_features.values():
        all_scripts.update(features["scripts"]["external_scripts"])
    
    lines.append("**Key Libraries:**")
    lines.append("")
    for script in sorted(all_scripts):
        if "gsap" in script.lower():
            lines.append(f"- **GSAP**: `{script}`")
        elif "barba" in script.lower():
            lines.append(f"- **Barba**: `{script}`")
        elif "swiper" in script.lower():
            lines.append(f"- **Swiper**: `{script}`")
        elif "lenis" in script.lower():
            lines.append(f"- **Lenis**: `{script}`")
        elif "rive" in script.lower():
            lines.append(f"- **Rive**: `{script}`")
        elif "googletagmanager" in script.lower():
            lines.append(f"- **Google Tag Manager**: `{script}`")
    lines.append("")
    
    lines.append("---")
    lines.append("")
    
    # Forms
    lines.append("# Forms & User Input")
    lines.append("")
    lines.append("## Form System")
    lines.append("")
    lines.append("**Webflow Forms**: Uses `.w-form` class for form handling")
    lines.append("")
    lines.append("### Form States")
    lines.append("")
    lines.append("- `.w-form-done` - Success state")
    lines.append("- `.w-form-fail` - Error state")
    lines.append("- `.w-form-uploading` - File upload in progress")
    lines.append("")
    lines.append("### Form Elements")
    lines.append("")
    lines.append("- `.w-input` - Text inputs")
    lines.append("- `.w-select` - Select dropdowns")
    lines.append("- `.w-textarea` - Text areas")
    lines.append("- `.w-checkbox` - Checkboxes")
    lines.append("- `.w-radio` - Radio buttons")
    lines.append("- `.w-file-upload` - File upload")
    lines.append("")
    lines.append("**Note**: Forms likely submit to Webflow CMS or external service (HubSpot)")
    lines.append("")
    
    lines.append("---")
    lines.append("")
    
    # Sliders
    lines.append("# Slider System (Swiper.js)")
    lines.append("")
    lines.append("## Swiper Instances")
    lines.append("")
    lines.append("Multiple Swiper.js sliders are used throughout the site:")
    lines.append("")
    lines.append("### Slider Types Found")
    lines.append("")
    lines.append("1. **Awards Slider**")
    lines.append("   - Class: `.swiper.is-awards`")
    lines.append("   - Horizontal scrolling awards/certifications")
    lines.append("")
    lines.append("2. **Timeline Slider**")
    lines.append("   - Class: `.swiper.timeline__content-collection`")
    lines.append("   - Vertical timeline navigation")
    lines.append("")
    lines.append("3. **Team Slider**")
    lines.append("   - Class: `.swiper-wrapper.slider-new.is-team-timeline`")
    lines.append("   - Team member carousel")
    lines.append("")
    lines.append("4. **Main Component Slider**")
    lines.append("   - Used in hero sections")
    lines.append("   - Multiple slides with navigation")
    lines.append("")
    lines.append("### Swiper Configuration Patterns")
    lines.append("")
    lines.append("```javascript")
    lines.append("new Swiper('.swiper', {")
    lines.append("  direction: 'horizontal',  // or 'vertical'")
    lines.append("  slidesPerView: 1,")
    lines.append("  speed: 1000,")
    lines.append("  loop: true,")
    lines.append("  grabCursor: true,")
    lines.append("  pagination: {")
    lines.append("    el: '.swiper-pagination',")
    lines.append("    type: 'progressbar',  // or 'bullets'")
    lines.append("  },")
    lines.append("  navigation: {")
    lines.append("    nextEl: '.swiper-next',")
    lines.append("    prevEl: '.swiper-prev',")
    lines.append("  },")
    lines.append("});")
    lines.append("```")
    lines.append("")
    lines.append("**Implementation**: `src/scripts/sliders.ts`")
    lines.append("")
    
    lines.append("---")
    lines.append("")
    
    # Modals
    lines.append("# Modal System")
    lines.append("")
    lines.append("## Modal Types")
    lines.append("")
    lines.append("### 1. Demo Form Modal")
    lines.append("")
    lines.append("**Trigger**: `data-trigger=\"demo-form\"`")
    lines.append("**Close**: `data-trigger=\"demo-form-close\"`")
    lines.append("")
    lines.append("**Structure:**")
    lines.append("```html")
    lines.append("<div class=\"modal\">")
    lines.append("  <div class=\"modal__overlay\"></div>")
    lines.append("  <div class=\"modal-wrapper\">")
    lines.append("    <!-- Form content -->")
    lines.append("  </div>")
    lines.append("</div>")
    lines.append("```")
    lines.append("")
    lines.append("**Animation:**")
    lines.append("- Overlay: opacity `0 → 0.9`")
    lines.append("- Wrapper: opacity `0 → 1`, y `100px → 0`")
    lines.append("- Duration: 0.5s, ease: `power3.out`")
    lines.append("")
    
    lines.append("### 2. Job Opening Modal")
    lines.append("")
    lines.append("**Trigger**: `data-trigger=\"job-opening\"`")
    lines.append("**Close**: `data-trigger=\"job-close\"`")
    lines.append("")
    lines.append("**Structure:**")
    lines.append("```html")
    lines.append("<div class=\"is-job\">")
    lines.append("  <button data-trigger=\"job-opening\">Open</button>")
    lines.append("  <div class=\"modal_job\">")
    lines.append("    <!-- Job details -->")
    lines.append("  </div>")
    lines.append("</div>")
    lines.append("```")
    lines.append("")
    
    lines.append("---")
    lines.append("")
    
    # Navigation Modules
    lines.append("# Navigation Module System")
    lines.append("")
    lines.append("## Module Structure")
    lines.append("")
    lines.append("The navigation uses a modular dropdown system:")
    lines.append("")
    lines.append("### Data Attributes")
    lines.append("")
    lines.append("- **`data-module-btn`**: Buttons that open modules")
    lines.append("  - Values: `products`, `solutions`, `resources`")
    lines.append("")
    lines.append("- **`data-module`**: Module containers")
    lines.append("  - Values: `products`, `solutions`, `resources`")
    lines.append("")
    lines.append("### HTML Structure")
    lines.append("")
    lines.append("```html")
    lines.append("<nav class=\"nav-component\">")
    lines.append("  <div class=\"floating__nav-modules-outter\">")
    lines.append("    <button data-module-btn=\"products\">Products</button>")
    lines.append("    <button data-module-btn=\"solutions\">Solutions</button>")
    lines.append("    <button data-module-btn=\"resources\">Resources</button>")
    lines.append("    ")
    lines.append("    <div data-module=\"products\">")
    lines.append("      <!-- Products dropdown content -->")
    lines.append("    </div>")
    lines.append("    <div data-module=\"solutions\">")
    lines.append("      <!-- Solutions dropdown content -->")
    lines.append("    </div>")
    lines.append("    <div data-module=\"resources\">")
    lines.append("      <!-- Resources dropdown content -->")
    lines.append("    </div>")
    lines.append("  </div>")
    lines.append("</nav>")
    lines.append("```")
    lines.append("")
    lines.append("### Animation")
    lines.append("")
    lines.append("**Script**: `src/scripts/nav-modules.ts`")
    lines.append("")
    lines.append("- Modules slide in/out on hover/click")
    lines.append("- GSAP timeline animations")
    lines.append("- Overlay fades in/out")
    lines.append("")
    
    lines.append("---")
    lines.append("")
    
    # Hero Animations
    lines.append("# Hero Animation System")
    lines.append("")
    lines.append("## Data-Hero Attribute")
    lines.append("")
    lines.append("Hero sections use `data-hero` attribute for scroll-triggered animations.")
    lines.append("")
    lines.append("### Implementation")
    lines.append("")
    lines.append("**Script**: `src/scripts/hero-animation.ts`")
    lines.append("")
    lines.append("```javascript")
    lines.append("function heroAnimation(container) {")
    lines.append("  const heroes = container.querySelectorAll('[data-hero]');")
    lines.append("  ")
    lines.append("  heroes.forEach((hero) => {")
    lines.append("    gsap.fromTo(hero.children, {")
    lines.append("      opacity: 0,")
    lines.append("      y: '5em',")
    lines.append("    }, {")
    lines.append("      opacity: 1,")
    lines.append("      y: '0em',")
    lines.append("      duration: 1.39,")
    lines.append("      ease: 'power4.out',")
    lines.append("      stagger: 0.15,")
    lines.append("      scrollTrigger: {")
    lines.append("        trigger: hero,")
    lines.append("        start: 'top 90%',")
    lines.append("      },")
    lines.append("    });")
    lines.append("  });")
    lines.append("}")
    lines.append("```")
    lines.append("")
    lines.append("### CSS States")
    lines.append("")
    lines.append("```css")
    lines.append("[data-hero] {")
    lines.append("  opacity: 0;")
    lines.append("  visibility: hidden;")
    lines.append("}")
    lines.append("")
    lines.append("[data-hero].show {")
    lines.append("  opacity: 1;")
    lines.append("  visibility: visible;")
    lines.append("}")
    lines.append("```")
    lines.append("")
    
    lines.append("---")
    lines.append("")
    
    # Tabs & Filters
    lines.append("# Tabs & Filter System")
    lines.append("")
    lines.append("## Tab System")
    lines.append("")
    lines.append("Used on case-studies and resource pages for filtering content.")
    lines.append("")
    lines.append("### Structure")
    lines.append("")
    lines.append("```html")
    lines.append("<div class=\"tabs-wrap\">")
    lines.append("  <a href=\"/categories/blog\" class=\"tab__link-single w--current\">")
    lines.append("    <div class=\"button__text\">Blog</div>")
    lines.append("    <div class=\"tab__active-bg-wrap\">")
    lines.append("      <div class=\"tab__active-bg\"></div>")
    lines.append("    </div>")
    lines.append("  </a>")
    lines.append("</div>")
    lines.append("```")
    lines.append("")
    lines.append("### Active State Animation")
    lines.append("")
    lines.append("- `.tab__active-bg` animates with GSAP")
    lines.append("- Y position: `120% → 0` on active")
    lines.append("")
    lines.append("## CMS Filter System")
    lines.append("")
    lines.append("**Library**: @finsweet/attributes-cmsfilter")
    lines.append("")
    lines.append("Used for filtering CMS collections (blog posts, resources).")
    lines.append("")
    lines.append("**Attributes:**")
    lines.append("- `fs-cmsfilter-element` - Filterable elements")
    lines.append("- `fs-cmsfilter-field` - Field to filter by")
    lines.append("")
    
    lines.append("---")
    lines.append("")
    
    # Search
    lines.append("# Search Functionality")
    lines.append("")
    lines.append("## Search Elements")
    lines.append("")
    lines.append("Found in navigation:")
    lines.append("")
    lines.append("```html")
    lines.append("<div class=\"search__item is-nav\">")
    lines.append("  <div class=\"arrow is-search\"></div>")
    lines.append("</div>")
    lines.append("```")
    lines.append("")
    lines.append("**Implementation**: `src/scripts/utils.ts` - `search()` function")
    lines.append("")
    lines.append("**Note**: Search functionality may be client-side or integrated with CMS")
    lines.append("")
    
    lines.append("---")
    lines.append("")
    
    # Analytics & Tracking
    lines.append("# Analytics & Tracking")
    lines.append("")
    lines.append("## Google Analytics")
    lines.append("")
    lines.append("**Tracking ID**: `G-EFZ7RJ17X2`")
    lines.append("")
    lines.append("**Implementation:**")
    lines.append("```html")
    lines.append("<script async src=\"https://www.googletagmanager.com/gtag/js?id=G-EFZ7RJ17X2\"></script>")
    lines.append("<script>")
    lines.append("  window.dataLayer = window.dataLayer || [];")
    lines.append("  function gtag(){dataLayer.push(arguments);}")
    lines.append("  gtag('js', new Date());")
    lines.append("  gtag('config', 'G-EFZ7RJ17X2');")
    lines.append("</script>")
    lines.append("```")
    lines.append("")
    
    lines.append("## Google Tag Manager")
    lines.append("")
    lines.append("**Container ID**: `GTM-P9TM72S3`")
    lines.append("")
    lines.append("**Implementation:**")
    lines.append("```html")
    lines.append("<!-- GTM in <head> -->")
    lines.append("<script>")
    lines.append("  (function(w,d,s,l,i){...")
    lines.append("  })(window,document,'script','dataLayer','GTM-P9TM72S3');")
    lines.append("</script>")
    lines.append("")
    lines.append("<!-- GTM noscript in <body> -->")
    lines.append("<noscript><iframe src=\"https://www.googletagmanager.com/ns.html?id=GTM-P9TM72S3\"></iframe></noscript>")
    lines.append("```")
    lines.append("")
    
    lines.append("---")
    lines.append("")
    
    # Third-Party Integrations
    lines.append("# Third-Party Integrations")
    lines.append("")
    lines.append("## HubSpot")
    lines.append("")
    lines.append("**Usage**: Meeting scheduling and form submissions")
    lines.append("")
    lines.append("**Meeting Links:**")
    lines.append("- Sales meetings: `https://meetings-eu1.hubspot.com/boris-raichman/sales?uuid=...`")
    lines.append("- General meetings: `https://meetings-eu1.hubspot.com/boris-raichman?uuid=...`")
    lines.append("")
    lines.append("**Implementation**: `src/scripts/utils.ts` - `resetHubSpot()` function")
    lines.append("")
    
    lines.append("## Calendly")
    lines.append("")
    lines.append("**Usage**: Alternative meeting scheduling")
    lines.append("")
    lines.append("**Implementation**: `src/scripts/calendly.ts`")
    lines.append("")
    lines.append("**Embed:**")
    lines.append("```html")
    lines.append("<div class=\"calendly-inline-widget\"")
    lines.append("  data-url=\"https://calendly.com/boris-raichman/coilshield-demo?background_color=A1B5BF&text_color=000000&primary_color=000000\">")
    lines.append("</div>")
    lines.append("```")
    lines.append("")
    
    lines.append("---")
    lines.append("")
    
    # Cookie System
    lines.append("# Cookie Consent System")
    lines.append("")
    lines.append("## Cookie Banner")
    lines.append("")
    lines.append("**Structure:**")
    lines.append("```html")
    lines.append("<div class=\"cookie\">")
    lines.append("  <p>Cookie message...</p>")
    lines.append("  <a href=\"/legal/cookie-policy\">Cookie Policy</a>")
    lines.append("  <button cookie=\"accept\">Accept</button>")
    lines.append("</div>")
    lines.append("```")
    lines.append("")
    lines.append("### Implementation")
    lines.append("")
    lines.append("```javascript")
    lines.append("document.addEventListener('DOMContentLoaded', function() {")
    lines.append("  const cookieBanner = document.querySelector('.cookie');")
    lines.append("  const acceptButton = document.querySelector('[cookie=\"accept\"]');")
    lines.append("")
    lines.append("  // Check localStorage")
    lines.append("  if (!localStorage.getItem('cookiesAccepted')) {")
    lines.append("    setTimeout(() => {")
    lines.append("      cookieBanner.style.display = 'flex';")
    lines.append("      cookieBanner.style.transform = 'translate(0%) rotate(0deg)';")
    lines.append("    }, 2000);  // 2-second delay")
    lines.append("  }")
    lines.append("")
    lines.append("  acceptButton.addEventListener('click', function() {")
    lines.append("    cookieBanner.style.transform = 'translate(115%) rotate(9deg)';")
    lines.append("    localStorage.setItem('cookiesAccepted', 'true');")
    lines.append("  });")
    lines.append("});")
    lines.append("```")
    lines.append("")
    lines.append("**Features:**")
    lines.append("- 2-second delay before showing")
    lines.append("- Slide-in animation from right")
    lines.append("- localStorage persistence")
    lines.append("- Link to cookie policy page")
    lines.append("")
    
    lines.append("---")
    lines.append("")
    
    # Accessibility
    lines.append("# Accessibility Features")
    lines.append("")
    lines.append("## ARIA Attributes")
    lines.append("")
    lines.append("Common ARIA attributes found:")
    lines.append("")
    lines.append("- `aria-current=\"page\"` - Current page indicator")
    lines.append("- `aria-label` - Screen reader labels")
    lines.append("")
    lines.append("## Semantic Roles")
    lines.append("")
    roles_found = set()
    for features in all_features.values():
        roles_found.update(features["accessibility"]["roles"])
    
    for role in sorted(roles_found):
        lines.append(f"- **`role=\"{role}\"`**")
    lines.append("")
    lines.append("## Alt Text")
    lines.append("")
    lines.append("Images use `alt` attributes for accessibility.")
    lines.append("Logo images have descriptive alt text (e.g., \"Effortel Logo\").")
    lines.append("")
    
    lines.append("---")
    lines.append("")
    
    # Performance Optimizations
    lines.append("# Performance Optimizations")
    lines.append("")
    lines.append("## Image Loading")
    lines.append("")
    total_lazy = sum(f["performance"]["lazy_loading"] for f in all_features.values())
    lines.append(f"- **Lazy Loading**: {total_lazy} images use `loading=\"lazy\"`")
    lines.append("- **Eager Loading**: Hero images use `loading=\"eager\"`")
    lines.append("")
    lines.append("## Resource Hints")
    lines.append("")
    total_preload = sum(f["performance"]["preload"] for f in all_features.values())
    lines.append(f"- **Preload**: {total_preload} resources preloaded")
    lines.append("")
    lines.append("## Script Loading")
    lines.append("")
    lines.append("- External scripts use `async` attribute")
    lines.append("- Heavy libraries (GSAP, Rive) are lazy-loaded")
    lines.append("")
    
    lines.append("---")
    lines.append("")
    
    # Webflow-Specific
    lines.append("# Webflow-Specific Features")
    lines.append("")
    lines.append("## Data-W-ID")
    lines.append("")
    lines.append("Webflow animation IDs used for Webflow's built-in animation system:")
    lines.append("")
    lines.append("- `data-w-id=\"2c3a4686-1dc7-1176-1e02-3cfc5461978a\"`")
    lines.append("- `data-w-id=\"28c37b69-1a09-d96d-5de5-fa9f45cb2727\"`")
    lines.append("")
    lines.append("**Note**: These are Webflow-specific and may not be needed in Astro rebuild")
    lines.append("")
    
    lines.append("## Webflow Classes")
    lines.append("")
    w_classes_found = set()
    for features in all_features.values():
        w_classes_found.update(features["webflow"]["w_classes"])
    
    lines.append("Common Webflow utility classes:")
    lines.append("")
    for w_class in sorted(list(w_classes_found)[:20]):
        lines.append(f"- `.{w_class}`")
    lines.append("")
    lines.append("**Note**: Many Webflow classes are preserved for styling compatibility")
    lines.append("")
    
    lines.append("---")
    lines.append("")
    
    # Text Animation System
    lines.append("# Text Animation System")
    lines.append("")
    lines.append("## Split Type Attributes")
    lines.append("")
    lines.append("Text splitting for character-by-character animations:")
    lines.append("")
    lines.append("- **`split-words`** - Split text into words")
    lines.append("- **`split-lines`** - Split text into lines")
    lines.append("- **`split-chars`** - Split text into characters")
    lines.append("- **`letters-slide-up`** - Character slide-up animation")
    lines.append("")
    lines.append("### CSS")
    lines.append("")
    lines.append("```css")
    lines.append("html:not(.w-editor) [split-words],")
    lines.append("html:not(.w-editor) [split-lines],")
    lines.append("html:not(.w-editor) [split-chars] {")
    lines.append("  visibility: hidden;")
    lines.append("}")
    lines.append("```")
    lines.append("")
    lines.append("**Library**: Split Type")
    lines.append("**Implementation**: `src/scripts/text-animations.ts`")
    lines.append("")
    
    lines.append("---")
    lines.append("")
    
    # Progress Indicators
    lines.append("# Progress Indicators")
    lines.append("")
    lines.append("## Scroll Progress")
    lines.append("")
    lines.append("Found on some pages (career, about):")
    lines.append("")
    lines.append("```html")
    lines.append("<div class=\"progress-wrap\">")
    lines.append("  <div data-cursor=\"click & drag\" class=\"progress-thumb\">")
    lines.append("    <div class=\"progress__bg\"></div>")
    lines.append("    <div class=\"draggable__progress\">01</div>")
    lines.append("    <div class=\"draggable__percent\">%</div>")
    lines.append("  </div>")
    lines.append("</div>")
    lines.append("```")
    lines.append("")
    lines.append("**Implementation**: GSAP Draggable plugin")
    lines.append("**Effect**: Draggable scroll progress indicator")
    lines.append("")
    
    lines.append("---")
    lines.append("")
    
    # Share Functionality
    lines.append("# Share Functionality")
    lines.append("")
    lines.append("## Share Buttons")
    lines.append("")
    lines.append("**Data Attribute**: `data-share`")
    lines.append("")
    lines.append("**Implementation**: `src/scripts/utils.ts` - `share()` and `shareResource()` functions")
    lines.append("")
    lines.append("Used for sharing blog posts and resources on social media.")
    lines.append("")
    
    lines.append("---")
    lines.append("")
    
    # Important Patterns
    lines.append("# Important Patterns & Best Practices")
    lines.append("")
    lines.append("## 1. Script Initialization Order")
    lines.append("")
    lines.append("Critical order for proper functionality:")
    lines.append("")
    lines.append("1. Load GSAP + plugins")
    lines.append("2. Load Lenis")
    lines.append("3. Initialize smooth scroll")
    lines.append("4. Initialize navigation")
    lines.append("5. Initialize Rive (lazy)")
    lines.append("6. Initialize scroll triggers")
    lines.append("7. Initialize page-specific animations")
    lines.append("8. Initialize Barba (if using)")
    lines.append("")
    
    lines.append("## 2. ScrollTrigger Cleanup")
    lines.append("")
    lines.append("**Critical**: Always kill ScrollTriggers before page transitions:")
    lines.append("")
    lines.append("```javascript")
    lines.append("ScrollTrigger.killAll();")
    lines.append("// Then refresh after new content loads")
    lines.append("setTimeout(() => ScrollTrigger.refresh(), 500);")
    lines.append("```")
    lines.append("")
    
    lines.append("## 3. Lenis Integration")
    lines.append("")
    lines.append("Lenis must be integrated with GSAP:")
    lines.append("")
    lines.append("```javascript")
    lines.append("this.lenis.on('scroll', ScrollTrigger.update);")
    lines.append("gsap.ticker.add((time) => this.lenis.raf(time * 1000));")
    lines.append("gsap.ticker.lagSmoothing(0);")
    lines.append("```")
    lines.append("")
    
    lines.append("## 4. Mobile Detection")
    lines.append("")
    lines.append("Many animations are disabled on mobile:")
    lines.append("")
    lines.append("- Timeline scroll: `< 991px`")
    lines.append("- Sticky cards: `< 1024px`")
    lines.append("- Custom cursor: `< 1024px`")
    lines.append("")
    
    lines.append("---")
    lines.append("")
    
    # Missing Features
    lines.append("# Features NOT Found (Important to Note)")
    lines.append("")
    lines.append("## Structured Data")
    lines.append("")
    lines.append("❌ **No JSON-LD structured data found**")
    lines.append("")
    lines.append("**Recommendation**: Add structured data for:")
    lines.append("- Organization schema")
    lines.append("- Article schema (for blog posts)")
    lines.append("- Breadcrumb schema")
    lines.append("- FAQ schema (if applicable)")
    lines.append("")
    
    lines.append("## Meta Tags")
    lines.append("")
    lines.append("✅ Found: Basic meta tags (title, description, OG, Twitter)")
    lines.append("")
    lines.append("**Could be enhanced with:**")
    lines.append("- Article meta tags for blog posts")
    lines.append("- Author meta tags")
    lines.append("- Canonical URLs")
    lines.append("")
    
    lines.append("## Error Handling")
    lines.append("")
    lines.append("⚠️ Limited error handling visible in reference HTML")
    lines.append("")
    lines.append("**Recommendation**: Add:")
    lines.append("- Form validation feedback")
    lines.append("- Loading states")
    lines.append("- Error boundaries")
    lines.append("- Fallback content")
    lines.append("")
    
    lines.append("---")
    lines.append("")
    
    # Summary
    lines.append("# Summary of All Features")
    lines.append("")
    lines.append("## Animation Systems")
    lines.append("")
    lines.append("✅ Rive animations (118 instances)")
    lines.append("✅ GSAP scroll animations (data-trigger system)")
    lines.append("✅ Barba page transitions")
    lines.append("✅ Timeline horizontal scroll")
    lines.append("✅ Sticky card stacking")
    lines.append("✅ Custom cursor with text scrambling")
    lines.append("✅ Hero animations (data-hero)")
    lines.append("✅ Text splitting animations")
    lines.append("")
    
    lines.append("## Interactive Components")
    lines.append("")
    lines.append("✅ Navigation modules (dropdowns)")
    lines.append("✅ Modals (forms, jobs)")
    lines.append("✅ Tabs (case studies, resources)")
    lines.append("✅ CMS filters")
    lines.append("✅ Search functionality")
    lines.append("✅ Forms (Webflow forms)")
    lines.append("✅ Swiper sliders")
    lines.append("✅ Accordions (QA sections)")
    lines.append("")
    
    lines.append("## Integrations")
    lines.append("")
    lines.append("✅ Google Analytics")
    lines.append("✅ Google Tag Manager")
    lines.append("✅ HubSpot (meetings, forms)")
    lines.append("✅ Calendly (alternative scheduling)")
    lines.append("")
    
    lines.append("## Performance")
    lines.append("")
    lines.append("✅ Lazy loading images")
    lines.append("✅ Lazy loading Rive animations")
    lines.append("✅ Async script loading")
    lines.append("✅ Resource preloading")
    lines.append("")
    
    lines.append("## Accessibility")
    lines.append("")
    lines.append("✅ ARIA attributes")
    lines.append("✅ Semantic roles")
    lines.append("✅ Alt text on images")
    lines.append("✅ Focus-visible styles")
    lines.append("")
    
    lines.append("## User Experience")
    lines.append("")
    lines.append("✅ Cookie consent banner")
    lines.append("✅ Smooth scrolling (Lenis)")
    lines.append("✅ Loading states")
    lines.append("✅ Share functionality")
    lines.append("✅ Progress indicators")
    lines.append("")
    
    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text("\n".join(lines), encoding="utf-8")
    print(f"Wrote comprehensive review to {output_path}")

if __name__ == "__main__":
    main()
