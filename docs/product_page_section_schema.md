# Product Page Layout + Shopify Section Schema + React/Tailwind Components

This document represents the **product detail page design** translated into:

1. Layout structure
2. Shopify section schema
3. React + Tailwind component architecture

---

## 🧱 Layout Structure

### Product Hero

Two-column responsive layout:

- Left: Image gallery
- Right: Product info + purchase controls

### Supporting Sections

- Feature/Reasons strip
- Reviews summary + list
- FAQ accordion
- Value propositions row
- Related products carousel

---

## ⚛️ React Component Architecture

### `<ProductPageLayout>`

Wrapper component controlling vertical spacing between sections.

```jsx
<div className="bg-[#22282b] text-[#2B2B2B]">{children}</div>
```

---

### `<ProductHero>`

```jsx
<section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 px-6 py-12">
  <ProductGallery />
  <ProductInfo />
</section>
```

#### `<ProductGallery>`

- Main image
- Thumbnail row
- Arrow navigation

Tailwind:
`rounded-lg bg-white shadow-sm`

#### `<ProductInfo>`

Includes:

- Rating
- Title
- Subtitle
- Price
- Bullet list
- Variant selector
- Quantity selector
- Add to cart button
- Shipping meta row

---

### `<FeatureReasons>`

Horizontal grid strip

```jsx
<section className="bg-[#F1ECE2] py-12">
  <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 text-center px-6">
    <ReasonCard />
  </div>
</section>
```

---

### `<ReviewsSection>`

Two-column summary + list

```jsx
<section className="max-w-6xl mx-auto px-6 py-16">
  <ReviewsSummary />
  <ReviewList />
</section>
```

---

### `<FAQAccordion>`

```jsx
<div className="max-w-4xl mx-auto space-y-3">
  <FAQItem />
</div>
```

Accordion button style:
`flex justify-between items-center border rounded-md px-5 py-4 bg-white`

---

### `<ValuePropsRow>`

```jsx
<section className="py-16">
  <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-10 text-center">
    <ValueProp />
  </div>
</section>
```

---

### `<RelatedProducts>`

Uses reusable product card component

```jsx
<section className="max-w-6xl mx-auto px-6 py-16">
  <h2 className="text-2xl font-semibold mb-8 text-center">You may also like</h2>
  <ProductGrid />
</section>
```

---

## 🛍 Shared Component

### `<ProductCard>`

```jsx
<div className="group bg-white rounded-lg shadow-sm hover:shadow-md transition p-4">
  <div className="aspect-square bg-[#F1ECE2] rounded-md mb-4" />
  <h3 className="text-sm font-medium">Product Name</h3>
  <p className="text-sm font-semibold mt-1">$28.00</p>
</div>
```

---

## 🛒 Shopify Section Schema

```json
{
  "name": "Product Detail Layout",
  "settings": [
    {
      "type": "checkbox",
      "id": "show_reviews",
      "label": "Show Reviews",
      "default": true
    },
    {
      "type": "checkbox",
      "id": "show_faq",
      "label": "Show FAQ",
      "default": true
    }
  ],
  "blocks": [
    {
      "type": "feature_reason",
      "name": "Reason",
      "settings": [
        { "type": "text", "id": "title", "label": "Title" },
        { "type": "textarea", "id": "text", "label": "Description" }
      ]
    },
    {
      "type": "faq_item",
      "name": "FAQ",
      "settings": [
        { "type": "text", "id": "question", "label": "Question" },
        { "type": "textarea", "id": "answer", "label": "Answer" }
      ]
    }
  ],
  "presets": [{ "name": "Product Detail Layout" }]
}
```
