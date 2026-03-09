# Pages, Sections, and Components Analysis

**Generated:** 2025-01-XX  
**Project:** Effortel Clone - Astro Website  
**Total Pages:** 54  
**Total Components:** 50+  
**Total Sections:** 13

---

## Table of Contents

1. [Page Overview](#page-overview)
2. [Component Inventory](#component-inventory)
3. [Section Components](#section-components)
4. [Hero Components](#hero-components)
5. [Layout Components](#layout-components)
6. [Page-by-Page Breakdown](#page-by-page-breakdown)
7. [Component Usage Statistics](#component-usage-statistics)

---

## Page Overview

### Core Pages (8)

- `index.astro` - Home page
- `about.astro` - About page
- `services.astro` - Services page
- `contact.astro` - Contact page
- `career.astro` - Career page
- `case-studies.astro` - Case studies listing
- `events.astro` - Events page
- `book-a-meeting.astro` - Book a meeting page

### Category Pages (2)

- `categories/blog.astro` - Blog listing
- `categories/news.astro` - News listing

### Client/Case Study Pages (14)

- `clients/airtel.astro`
- `clients/carrefour-mobile.astro`
- `clients/daily-telecom.astro`
- `clients/equitel.astro`
- `clients/melita.astro`
- `clients/neibo.astro`
- `clients/optima.astro`
- `clients/orange.astro`
- `clients/tele2.astro`
- `clients/telenet.astro`
- `clients/undo.astro`
- `clients/unomobile.astro`
- `clients/vodafone.astro`
- `clients/voo.astro`

### Product Pages (5)

- `products/ems.astro` - Main EMS product page
- `products/ems/customer-management.astro`
- `products/ems/product-resource-management.astro`
- `products/ems/real-time-service-management-control.astro`
- `products/ems/third-party-integration.astro`

### Solution Pages (2)

- `solutions/mvno-launchpad.astro` - MVNO Launchpad solution
- `solutions/mno-mobile-network-operator.astro` - MNO solution

### Resource/Blog Pages (18)

- `resources/[...slug].astro` - Dynamic resource/article pages
- Plus 17 individual resource pages (blog articles)

### Legal Pages (4)

- `legal/cookie-policy.astro`
- `legal/privacy-policy.astro`
- `legal/terms-of-use.astro`
- `legal/whistleblowing-protection.astro`

---

## Component Inventory

### Layout Components (2)

Located in: `src/components/layout/`

1. **Nav.astro**
   - Main navigation component
   - Used on: All pages (via BaseLayout or ContactLayout)
   - Features: Responsive navigation, mobile menu

2. **Footer.astro**
   - Site footer component
   - Used on: All pages (via BaseLayout or ContactLayout)
   - Features: Links, social media, company info

### Hero Components (6)

Located in: `src/components/hero/`

1. **Hero.astro**
   - Main home page hero
   - Used on: Home page (via BaseLayout with showHomeContent)
   - Features: Large hero section with CTA

2. **SimpleHero.astro**
   - Simple hero with title, subtitle, description, image
   - Used on: About, Products, Services
   - Props: `title`, `subtitle`, `description`, `imageUrl`, `graphicImageUrl`, etc.

3. **ContactHero.astro**
   - Contact page specific hero
   - Used on: Contact page
   - Features: Contact-specific messaging

4. **BookAMeetingHero.astro**
   - Book a meeting page hero
   - Used on: Book a meeting page
   - Features: Meeting booking focus

5. **ProductDetailHero.astro**
   - Product detail page hero
   - Used on: Product sub-pages
   - Features: Product-specific hero

6. **SplitHero.astro**
   - Split layout hero section
   - Used on: Services page
   - Features: Two-column hero layout

### Section Components (13)

Located in: `src/components/sections/`

1. **AwardsSection.astro**
   - Displays company awards and recognition
   - Used on: Home, About, Services, Solutions, Products
   - Features: Award logos and certifications

2. **BSSOSSSection.astro**
   - BSS/OSS capabilities showcase
   - Used on: Home page
   - Features: Feature grid, capabilities display

3. **CTASection.astro**
   - Call-to-action section
   - Used on: Most pages
   - Props: `title`, `description`, `heading`, `buttonText`, `buttonLink`
   - Features: Customizable CTA with button

4. **IconCardsSection.astro**
   - Icon-based card grid
   - Used on: Various pages
   - Features: Icon cards with descriptions

5. **InterfaceSection.astro**
   - Interface/dashboard showcase
   - Used on: Home, Products
   - Features: Product interface preview

6. **LogosSection.astro**
   - Client/partner logos display
   - Used on: Home page
   - Features: Logo carousel/grid

7. **MVNOLaunchpadSection.astro**
   - MVNO Launchpad feature section
   - Used on: Home page
   - Features: MVNO launchpad promotion

8. **OfficesSection.astro**
   - Office locations display
   - Used on: Contact page
   - Features: Office locations and contact info

9. **PartnerLogosSection.astro**
   - Partner logos display
   - Used on: Case studies page
   - Props: `heading`, `description`, `partnerLogos`
   - Features: Partner logo grid

10. **SubscribeSection.astro**
    - Newsletter subscription section
    - Used on: Resource/blog pages, Client case study pages
    - Features: Email subscription form

11. **TeamSection.astro**
    - Team members display
    - Used on: About page
    - Props: `subtitle`, `title`, `titleHtml`, `description`, `members`
    - Features: Team member cards with photos and bios

12. **TestimonialsSection.astro**
    - Customer testimonials
    - Used on: About, Case studies
    - Props: `title`, `testimonials`
    - Features: Testimonial cards with quotes and client info

13. **TimelineSection.astro**
    - Company timeline/history
    - Used on: About page
    - Props: `items`, `startYear`, `endYear`
    - Features: Chronological timeline display

### Blog Components (7)

Located in: `src/components/blog/`

1. **BlogContentSection.astro**
   - Blog/article content wrapper
   - Used on: Resource pages, Client case study pages
   - Props: `content` (HTML string or slot)
   - Features: Rich text content display

2. **BlogHeroSlider.astro**
   - Featured blog posts slider
   - Used on: Blog category page
   - Props: `featuredPosts`
   - Features: Hero slider with featured articles

3. **BlogListingSection.astro**
   - Blog posts listing/grid
   - Used on: Blog category page
   - Props: `posts`
   - Features: Paginated blog post grid

4. **CaseStudiesGrid.astro**
   - Case studies grid display
   - Used on: Case studies page
   - Props: `subtitle`, `heading`, `caseStudies`
   - Features: Grid of case study cards

5. **CaseStudyHero.astro**
   - Case study/article hero
   - Used on: Client pages, Resource pages
   - Props: `backLink`, `backLinkText`, `title`, `readTime`, `publishDate`, `thumbnailColor`, `logoImage`, `logoAlt`
   - Features: Article header with metadata

6. **ResourceTabs.astro**
   - Resource category tabs
   - Used on: Blog, News, Case studies pages
   - Props: `currentTab`
   - Features: Tab navigation between resource types

7. **TabNavigation.astro**
   - Tab navigation component
   - Used on: Case studies page
   - Props: `tabs`
   - Features: Horizontal tab navigation

### MVNO Components (8)

Located in: `src/components/mvno/`

1. **MVNOBentoSection.astro**
   - Bento-style grid layout
   - Used on: MVNO Launchpad solution page
   - Features: Modern bento grid design

2. **MVNOHeroSection.astro**
   - MVNO solution hero
   - Used on: MVNO Launchpad solution page
   - Features: MVNO-focused hero

3. **MVNOHeroTimelineSection.astro**
   - Hero with integrated timeline
   - Used on: MVNO Launchpad solution page
   - Features: Combined hero and timeline

4. **MVNOKeyInsightsSection.astro**
   - Key insights display
   - Used on: MVNO Launchpad solution page
   - Features: Insights and statistics

5. **MVNOPrettyImageSection.astro**
   - Image showcase section
   - Used on: MVNO Launchpad solution page
   - Features: Large image display

6. **MVNORevolutionGraphSection.astro**
   - Revolution/growth graph
   - Used on: MVNO Launchpad solution page
   - Features: Data visualization

7. **MVNOSolutionsSection.astro**
   - MVNO solutions showcase
   - Used on: MVNO Launchpad solution page
   - Features: Solution cards/features

8. **MVNOTimelineSection.astro**
   - MVNO timeline section
   - Used on: MVNO Launchpad solution page
   - Features: Timeline visualization

### MNO Components (8)

Located in: `src/components/mno/`

1. **MNOBentoSection.astro**
   - Bento-style grid layout
   - Used on: MNO solution page
   - Features: Modern bento grid design

2. **MNOHeroSection.astro**
   - MNO solution hero
   - Used on: MNO solution page
   - Features: MNO-focused hero

3. **MNOIconCardsSection.astro**
   - Icon cards section
   - Used on: MNO solution page
   - Features: Icon-based feature cards

4. **MNOOSSBSSSection.astro**
   - OSS/BSS capabilities
   - Used on: MNO solution page
   - Features: OSS/BSS feature display

5. **MNOPrettyImageSection.astro**
   - Image showcase section
   - Used on: MNO solution page
   - Features: Large image display

6. **MNOPrettySliderSection.astro**
   - Image slider section
   - Used on: MNO solution page
   - Features: Image carousel/slider

7. **MNOStickyCardsSection.astro**
   - Sticky cards section
   - Used on: MNO solution page
   - Features: Sticky scroll cards

8. **MNOTimelineSection.astro**
   - MNO timeline section
   - Used on: MNO solution page
   - Features: Timeline visualization

### Product Components (3)

Located in: `src/components/product/`

1. **EMSCapabilitiesSection.astro**
   - EMS capabilities display
   - Used on: EMS product page
   - Features: Capability cards/features

2. **ProductPrettyImageSection.astro**
   - Product image showcase
   - Used on: About, Product pages
   - Props: `subtitle`, `title`, `description`, `desktopImage`, `mobileImage`
   - Features: Responsive product images

3. **WhyChooseEMSSection.astro**
   - Why choose EMS section
   - Used on: EMS product page
   - Features: Benefits and features

### Shared Components (7)

Located in: `src/components/shared/`

1. **ContactForm.astro**
   - Contact form component
   - Used on: Contact page
   - Features: Form submission handling

2. **EventCard.astro**
   - Event card component
   - Used on: Events page
   - Features: Event information card

3. **EventCardGrid.astro**
   - Event cards grid
   - Used on: Events page
   - Props: `events`
   - Features: Grid of event cards

4. **Globe.astro**
   - Globe visualization
   - Used on: Various pages
   - Features: Interactive globe

5. **OptimizedImage.astro**
   - Optimized image component
   - Used on: Various pages
   - Features: Image optimization wrapper

6. **SectionHeader.astro**
   - Section header component
   - Used on: Various pages
   - Features: Consistent section headers

7. **StructuredData.astro**
   - Structured data (JSON-LD)
   - Used on: All pages (via BaseLayout)
   - Props: `type`
   - Features: SEO structured data

---

## Page-by-Page Breakdown with Exact Component Order

### Home Page (`index.astro`)

**Layout:** BaseLayout (with showHomeContent=true)

**Exact Component Order:**

1. `<Nav />` (via BaseLayout)
2. `<Hero />` (via BaseLayout when showHomeContent=true)
3. `<LogosSection />` (via BaseLayout)
4. `<BSSOSSSection />` (via BaseLayout)
5. `<InterfaceSection />` (via BaseLayout)
6. `<MVNOLaunchpadSection />` (via BaseLayout)
7. `<AwardsSection />` (via BaseLayout)
8. `<CTASection />` (via BaseLayout)
9. `<Footer />` (via BaseLayout)
10. `<Analytics />` (via BaseLayout, at end of body)

**Additional Elements:**

- Cursor elements (custom cursor tooltip)
- Script initialization

---

### About Page (`about.astro`)

**Layout:** Custom (standalone HTML)

**Exact Component Order:**

1. `<Nav />`
2. `<SimpleHero />` (subtitle, title, description, image)
3. `<TimelineSection />` (company history timeline)
4. `<TeamSection />` (team members grid)
5. Custom section (Effortel Advantage - inline HTML)
6. `<ProductPrettyImageSection />` (Empowering Your Business section)
7. `<TestimonialsSection />` (Voices of Success)
8. `<AwardsSection />`
9. `<CTASection />` (Ready to transform your telecomm business?)
10. `<Footer />`
11. Script initialization
12. `<Analytics />` (not present - uses custom layout)

---

### Services Page (`services.astro`)

**Layout:** Custom (standalone HTML)

**Exact Component Order:**

1. `<Nav />`
2. `<SplitHero />`
3. `<AwardsSection />`
4. `<CTASection />`
5. `<Footer />`
6. Script initialization

---

### Contact Page (`contact.astro`)

**Layout:** ContactLayout

**Exact Component Order:**

1. `<Nav />` (via ContactLayout)
2. `<ContactHero />` (via ContactLayout)
3. `<OfficesSection />` (via ContactLayout)
4. `<Footer />` (via ContactLayout)
5. Script initialization (via ContactLayout)
6. `<Analytics />` (via ContactLayout)

---

### Career Page (`career.astro`)

**Layout:** Custom (standalone HTML)

**Exact Component Order:**

1. `<Nav />`
2. Custom Hero Section (inline HTML - "Ignite Your Passion at Effortel")
3. Custom Values Section (inline HTML - "Our Values Are the Cornerstone")
4. Custom Gallery Section (inline HTML - career images marquee)
5. Custom Growth Section (inline HTML - "Your Growth is Our Investment")
6. Custom Benefits Section (inline HTML - "Effortel Employee Benefits")
7. `<ProductPrettyImageSection />` (Join a Global Community of Innovators)
8. Custom Talent Growth Section (inline HTML - "Nurturing Talent, Achieving Success")
9. Custom Job Openings Section (inline HTML - "Are you ready to ignite your passion?")
10. `<CTASection />`
11. `<Footer />`
12. Script initialization

---

### Case Studies Page (`case-studies.astro`)

**Layout:** BaseLayout

**Exact Component Order:**

1. `<Nav />` (via BaseLayout)
2. Custom Section with `<TabNavigation />` (tabs: Blog, Events, Case studies, News)
3. `<TestimonialsSection />` (Success Stories)
4. `<CaseStudiesGrid />` (You are in great company)
5. `<PartnerLogosSection />` (And many more happy clients...)
6. `<CTASection />`
7. `<Footer />` (via BaseLayout)
8. `<Analytics />` (via BaseLayout)

---

### Events Page (`events.astro`)

**Layout:** BaseLayout

**Exact Component Order:**

1. `<Nav />` (via BaseLayout)
2. Custom Section with `<TabNavigation />` (tabs: Blog, Events, Case studies, News)
3. Custom Section (Upcoming Events header)
4. Event Cards (using `<EventCard />` component in loop)
5. `<CTASection />` (Want to meet us at an event?)
6. `<Footer />` (via BaseLayout)
7. `<Analytics />` (via BaseLayout)

---

### Book a Meeting Page (`book-a-meeting.astro`)

**Layout:** BaseLayout

**Exact Component Order:**

1. `<Nav />` (via BaseLayout)
2. `<BookAMeetingHero />`
3. `<OfficesSection />`
4. `<Footer />` (via BaseLayout)
5. `<Analytics />` (via BaseLayout)

---

### Blog Category Page (`categories/blog.astro`)

**Layout:** BaseLayout

**Exact Component Order:**

1. `<Nav />` (via BaseLayout)
2. `<ResourceTabs />` (currentTab="blog")
3. `<BlogHeroSlider />` (featured posts)
4. `<BlogListingSection />` (all blog posts)
5. `<Footer />` (via BaseLayout)
6. `<Analytics />` (via BaseLayout)

---

### News Category Page (`categories/news.astro`)

**Layout:** BaseLayout

**Exact Component Order:**

1. `<Nav />` (via BaseLayout)
2. `<ResourceTabs />` (currentTab="news")
3. `<BlogHeroSlider />` (featured news posts)
4. `<BlogListingSection />` (all news posts)
5. `<Footer />` (via BaseLayout)
6. `<Analytics />` (via BaseLayout)

---

### Client Pages (14 pages - all identical structure)

**Layout:** BaseLayout

**Pages:** airtel, carrefour-mobile, daily-telecom, equitel, melita, neibo, optima, orange, tele2, telenet, undo, unomobile, vodafone, voo

**Exact Component Order:**

1. `<Nav />` (via BaseLayout)
2. `<CaseStudyHero />` (with backLink, title, readTime, publishDate, thumbnailColor, logoImage)
3. `<BlogContentSection />` (case study content)
4. `<SubscribeSection />`
5. `<Footer />` (via BaseLayout)
6. `<Analytics />` (via BaseLayout)

---

### EMS Product Page (`products/ems.astro`)

**Layout:** BaseLayout

**Exact Component Order:**

1. `<Nav />` (via BaseLayout)
2. `<SimpleHero />` (OSS/BSS Solution Built for Efficiency and Growth)
3. `<EMSCapabilitiesSection />`
4. `<InterfaceSection />`
5. `<WhyChooseEMSSection />`
6. `<CTASection />` (Ready to transform your telecom business?)
7. `<Footer />` (via BaseLayout)
8. `<Analytics />` (via BaseLayout)

---

### EMS Customer Management (`products/ems/customer-management.astro`)

**Layout:** BaseLayout

**Exact Component Order:**

1. `<Nav />` (via BaseLayout)
2. `<ProductDetailHero />` (backLink to /products/ems, title: Customer Management)
3. `<IconCardsSection />` (Key features: Custom Relationship Management, Interaction Management, Point of Sales, Number Portability Management)
4. `<CTASection />` (Ready to claim your stake in the MVNO revolution?)
5. `<Footer />` (via BaseLayout)
6. `<Analytics />` (via BaseLayout)

---

### EMS Product Resource Management (`products/ems/product-resource-management.astro`)

**Layout:** BaseLayout

**Exact Component Order:**

1. `<Nav />` (via BaseLayout)
2. `<ProductDetailHero />` (backLink to /products/ems, title: Product & Resource Management)
3. `<IconCardsSection />` (Key features: Mediation Management, Facility Management, Resource Management, Product Catalogue, Order Management)
4. `<CTASection />` (Ready to claim your stake in the MVNO revolution?)
5. `<Footer />` (via BaseLayout)
6. `<Analytics />` (via BaseLayout)

---

### EMS Real-Time Service Management (`products/ems/real-time-service-management-control.astro`)

**Layout:** BaseLayout

**Exact Component Order:**

1. `<Nav />` (via BaseLayout)
2. `<ProductDetailHero />` (backLink to /products/ems, title: Real-Time Service Management & Control)
3. `<IconCardsSection />` (Key features: Billing, Scheduler, Event Management, User Management, Online Charging System, Settings & Control Management, AAA)
4. `<CTASection />` (Ready to claim your stake in the MVNO revolution?)
5. `<Footer />` (via BaseLayout)
6. `<Analytics />` (via BaseLayout)

---

### EMS Third-Party Integration (`products/ems/third-party-integration.astro`)

**Layout:** BaseLayout

**Exact Component Order:**

1. `<Nav />` (via BaseLayout)
2. `<ProductDetailHero />` (backLink to /products/ems, title: Third-Party Integration)
3. `<IconCardsSection />` (Key features: Gateways, BAO)
4. `<CTASection />` (Ready to claim your stake in the MVNO revolution?)
5. `<Footer />` (via BaseLayout)
6. `<Analytics />` (via BaseLayout)

---

### MVNO Launchpad Solution (`solutions/mvno-launchpad.astro`)

**Layout:** BaseLayout

**Exact Component Order:**

1. `<Nav />` (via BaseLayout)
2. `<MVNOHeroTimelineSection />`
3. `<MVNOBentoSection />`
4. `<MVNOSolutionsSection />`
5. `<MVNORevolutionGraphSection />`
6. `<MVNOKeyInsightsSection />`
7. `<MVNOPrettyImageSection />`
8. `<AwardsSection />`
9. `<CTASection />`
10. `<Footer />` (via BaseLayout)
11. `<Analytics />` (via BaseLayout)

---

### MNO Solution (`solutions/mno-mobile-network-operator.astro`)

**Layout:** BaseLayout

**Exact Component Order:**

1. `<Nav />` (via BaseLayout)
2. `<MNOHeroSection />`
3. `<MNOOSSBSSSection />`
4. `<MNOPrettySliderSection />`
5. `<MNOStickyCardsSection />`
6. `<MNOPrettyImageSection />`
7. `<MNOIconCardsSection />`
8. `<MNOBentoSection />`
9. `<MNOTimelineSection />`
10. `<Footer />` (via BaseLayout)
11. `<Analytics />` (via BaseLayout)

---

### Resource Pages (`resources/[...slug].astro`)

**Layout:** BaseLayout

**Exact Component Order:**

1. `<Nav />` (via BaseLayout)
2. `<CaseStudyHero />` (backLink to /categories/blog, title from resource data, readTime, publishDate, thumbnailColor)
3. `<BlogContentSection />` (renders Content from resource markdown)
4. `<SubscribeSection />`
5. `<Footer />` (via BaseLayout)
6. `<Analytics />` (via BaseLayout)

**Note:** This is a dynamic page that generates 18 individual resource/blog article pages.

---

### Legal Pages (4 pages)

**Layout:** BaseLayout

**Pages:** cookie-policy, privacy-policy, terms-of-use, whistleblowing-protection

**Exact Component Order:**

1. `<Nav />` (via BaseLayout)
2. Custom Section (back button + page title + last updated date)
3. Custom Table of Contents (generated by JavaScript)
4. Custom Content Section (legal text content in `.blog-content .blog-rich.w-richtext`)
5. `<Footer />` (via BaseLayout)
6. `<Analytics />` (via BaseLayout)

**Note:** Legal pages use inline HTML for content, not components.

---

## Component Usage Statistics

### Most Used Components

1. **BaseLayout** - 49 pages
2. **Nav** - 54 pages (all pages)
3. **Footer** - 54 pages (all pages)
4. **CTASection** - 25+ pages
5. **AwardsSection** - 15+ pages
6. **CaseStudyHero** - 32 pages (14 clients + 18 resources)
7. **BlogContentSection** - 32 pages (14 clients + 18 resources)
8. **SubscribeSection** - 32 pages (14 clients + 18 resources)

### Component Categories

- **Layout Components:** 2 (Nav, Footer)
- **Hero Components:** 6 (Hero, SimpleHero, ContactHero, etc.)
- **Section Components:** 13 (Awards, CTA, Testimonials, etc.)
- **Blog Components:** 7 (BlogContent, CaseStudyHero, etc.)
- **MVNO Components:** 8 (MVNO-specific sections)
- **MNO Components:** 8 (MNO-specific sections)
- **Product Components:** 3 (EMS-specific sections)
- **Shared Components:** 7 (ContactForm, EventCard, etc.)

**Total Components:** 54

### Layout Usage

- **BaseLayout:** Used by 49 pages
  - Provides: Nav, Footer, structured data, global styles
  - Can include home content via `showHomeContent` prop
- **ContactLayout:** Used by 1 page (Contact)
  - Provides: Nav, Footer, contact-specific styling

- **Custom Layout:** Used by 2 pages (About, Services)
  - Standalone HTML structure with manual component imports

---

## Component Dependencies

### BaseLayout Dependencies

- Nav
- Footer
- StructuredData
- Analytics (Vercel)
- Global CSS

### Common Component Patterns

1. **Hero + Content + CTA Pattern**
   - Used on: Product pages, Solution pages
   - Components: Hero → Content Sections → CTA

2. **Case Study Pattern**
   - Used on: Client pages, Resource pages
   - Components: CaseStudyHero → BlogContentSection → SubscribeSection

3. **Listing Pattern**
   - Used on: Blog, News, Case studies
   - Components: TabNavigation → Content Grid → CTA

4. **Feature Showcase Pattern**
   - Used on: Solution pages
   - Components: Hero → Multiple Feature Sections → CTA

---

## Notes

- All pages include Vercel Analytics via BaseLayout/ContactLayout
- Structured data is automatically included via BaseLayout
- Most pages use BaseLayout for consistency
- Client and Resource pages share the same component structure
- Solution pages (MVNO/MNO) have specialized component sets
- Product pages use a mix of generic and product-specific components

---

## Common Component Order Patterns

### Pattern 1: Home Page Pattern

```
Nav → Hero → LogosSection → BSSOSSSection → InterfaceSection → MVNOLaunchpadSection → AwardsSection → CTASection → Footer
```

### Pattern 2: Case Study/Article Pattern

```
Nav → CaseStudyHero → BlogContentSection → SubscribeSection → Footer
```

**Used by:** All 14 client pages + 18 resource pages (32 pages total)

### Pattern 3: Product Detail Pattern

```
Nav → ProductDetailHero → IconCardsSection → CTASection → Footer
```

**Used by:** All 4 EMS sub-pages (customer-management, product-resource-management, real-time-service-management-control, third-party-integration)

### Pattern 4: Solution Page Pattern (MVNO)

```
Nav → MVNOHeroTimelineSection → MVNOBentoSection → MVNOSolutionsSection → MVNORevolutionGraphSection → MVNOKeyInsightsSection → MVNOPrettyImageSection → AwardsSection → CTASection → Footer
```

### Pattern 5: Solution Page Pattern (MNO)

```
Nav → MNOHeroSection → MNOOSSBSSSection → MNOPrettySliderSection → MNOStickyCardsSection → MNOPrettyImageSection → MNOIconCardsSection → MNOBentoSection → MNOTimelineSection → Footer
```

### Pattern 6: Category Listing Pattern

```
Nav → ResourceTabs → BlogHeroSlider → BlogListingSection → Footer
```

**Used by:** Blog and News category pages

### Pattern 7: Simple Page Pattern

```
Nav → Hero → [Content Sections] → CTASection → Footer
```

**Used by:** Services, About (with variations)

### Pattern 8: Contact Pattern

```
Nav → ContactHero → OfficesSection → Footer
```

**Used by:** Contact, Book a Meeting

---

## Component Order Summary by Page Type

### Always Present (All Pages)

1. **Nav** - First component on every page
2. **Footer** - Last visible component (before scripts)
3. **Analytics** - Last element in body (on BaseLayout/ContactLayout pages)

### Most Common Sequences

**Hero → Content → CTA → Footer** (Most product/solution pages)

- Hero component
- 1-8 content sections
- CTASection
- Footer

**Hero → Content → Subscribe → Footer** (All case study/resource pages)

- CaseStudyHero
- BlogContentSection
- SubscribeSection
- Footer

**Tabs → Slider → Listing → Footer** (Category pages)

- ResourceTabs/TabNavigation
- BlogHeroSlider (or similar)
- BlogListingSection (or similar)
- Footer

---

## Layout Structure

### BaseLayout Structure

```
<html>
  <head>
    - Meta tags
    - StructuredData (Organization, WebSite)
    - Font preloads
  </head>
  <body>
    <div class="page-wrapper">
      <Nav />
      <div class="main-wrapper">
        {showHomeContent ? Home sections : <slot />}
        <Footer />
      </div>
    </div>
    <!-- Cursor elements -->
    <script>...</script>
    <Analytics />
  </body>
</html>
```

### ContactLayout Structure

```
<html>
  <head>
    - Meta tags
    - Font preloads
  </head>
  <body>
    <div class="page-wrapper">
      <Nav />
      <div class="main-wrapper">
        <slot />
        <Footer />
      </div>
    </div>
    <script>...</script>
    <Analytics />
  </body>
</html>
```

### Custom Layout Structure (About, Services, Career)

```
<html>
  <head>
    - Meta tags
    - Font preloads
  </head>
  <body>
    <div class="page-wrapper">
      <Nav />
      <div class="main-wrapper">
        <!-- Inline components and sections -->
        <Footer />
      </div>
    </div>
    <script>...</script>
    <!-- No Analytics (custom layout) -->
  </body>
</html>
```

---

## Notes

- **Nav and Footer** appear on every single page
- **Analytics** appears on all BaseLayout and ContactLayout pages (49 pages)
- **CTASection** appears on 25+ pages, typically near the end before Footer
- **AwardsSection** appears on 15+ pages, typically in the middle or end
- **SubscribeSection** appears only on case study and resource pages (32 pages)
- **Legal pages** use inline HTML instead of components for content
- **Career page** has the most custom inline sections (9 sections)
- **Solution pages** have the most specialized components (8-9 MVNO/MNO components)

---

**Last Updated:** 2025-01-XX  
**Maintained By:** Development Team
