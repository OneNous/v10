# Comprehensive Reference HTML Review Plan

## Current Status

Based on automated review, we found issues with:

- Section counts (Astro uses components, not direct `<section>` tags)
- Title matching (titles may be in frontmatter props)
- Need to verify component mapping

## Review Strategy

### Phase 1: Core Pages (Priority 1)

1. **home.html** → `index.astro`
   - Verify all sections/components match
   - Check Hero, LogosSection, BSSOSSSection, InterfaceSection, etc.
2. **about.html** → `about.astro`
   - Verify SimpleHero, TimelineSection, TeamSection, TestimonialsSection
   - Check timeline data matches
   - Check team member data matches
3. **services.html** → `services.astro`
   - Verify service cards match
   - Check all service sections
4. **contact.html** → `contact.astro`
   - Verify ContactHero, OfficesSection
   - Check contact form structure

### Phase 2: Category & Product Pages (Priority 2)

5. **categories-blog.html** → `categories/blog.astro`
6. **categories-news.html** → `categories/news.astro`
7. **products-ems.html** → `products/ems.astro`

### Phase 3: Solution Pages (Priority 2)

8. **solutions-mvno-launchpad.html** → `solutions/mvno-launchpad.astro`
9. **solutions-mno-mobile-network-operator.html** → `solutions/mno-mobile-network-operator.astro`

### Phase 4: Other Pages (Priority 3)

10. **career.html** → `career.astro`
11. **case-studies.html** → `case-studies.astro`
12. **events.html** → `events.astro`
13. **book-a-meeting.html** → `book-a-meeting.astro`

## Review Checklist Per Page

For each page, verify:

### 1. Meta Tags

- [ ] Title matches exactly
- [ ] Meta description matches
- [ ] OG tags (og:title, og:description, og:image, og:type)
- [ ] Twitter tags (twitter:card, twitter:title, twitter:description, twitter:image)

### 2. Page Structure

- [ ] Hero section matches (content, styling, images)
- [ ] All main sections present
- [ ] Section order matches
- [ ] Section IDs and classes match

### 3. Content

- [ ] Headings match (h1, h2, h3)
- [ ] Paragraph text matches
- [ ] Button text and links match
- [ ] Image sources match (localized paths)

### 4. Components

- [ ] Component props match reference data
- [ ] Component order matches
- [ ] All components from reference are implemented

### 5. CSS Classes

- [ ] All classes from reference exist in Astro
- [ ] Class combinations match
- [ ] Responsive classes match

### 6. JavaScript/Interactivity

- [ ] Data attributes match (data-_, aria-_)
- [ ] Animation attributes match
- [ ] Form elements match (if applicable)

## Next Steps

1. Start with **about.html** - detailed manual review
2. Extract specific content from reference HTML
3. Compare with Astro implementation
4. Document all differences
5. Fix issues found
6. Move to next page
