# Collection Landing Page + Shopify Section Schema + React/Tailwind Components

This document represents the **shop/collection landing page design** translated into:

1. Layout structure
2. Shopify section schema
3. React + Tailwind component architecture

---

## 🧱 Layout Structure

The page is made of multiple stacked product collection sections:

- Section header (title + View All link)
- Product grid

Sections include:
New Arrivals, Best Sellers, Conversation Cards, Practice Kits, Bundle & Save, Apparel, Printables, Posters, Manifesto Collection, Journals

---

## ⚛️ React Component Architecture

### `<CollectionLandingPage>`

```jsx
<div className="bg-[#22282b] space-y-20 py-12">
  <CollectionSection />
</div>
```

---

### `<CollectionSection>`

```jsx
<section className="max-w-6xl mx-auto px-6">
  <SectionHeader title="New Arrivals" />
  <ProductGrid />
</section>
```

---

### `<SectionHeader>`

```jsx
<div className="flex justify-between items-center mb-6">
  <h2 className="text-xl font-semibold">Section Title</h2>
  <a className="text-sm text-[#2F5D50] hover:underline">View All</a>
</div>
```

---

### `<ProductGrid>`

```jsx
<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
  <ProductCard />
</div>
```

---

### `<ProductCard>`

```jsx
<div className="group">
  <div className="aspect-square bg-white rounded-md shadow-sm p-4">
    <div className="bg-[#F1ECE2] w-full h-full rounded-md" />
  </div>
  <h3 className="mt-3 text-sm font-medium">Product Title</h3>
  <p className="text-sm font-semibold">$32.00</p>
</div>
```

Badges:
`absolute top-2 left-2 bg-[#E8B04A] text-white text-xs px-2 py-1 rounded-full`

---

## 🛒 Shopify Section Schema

```json
{
  "name": "Collection Landing Builder",
  "blocks": [
    {
      "type": "collection_section",
      "name": "Collection Section",
      "settings": [
        { "type": "text", "id": "title", "label": "Section Title" },
        { "type": "collection", "id": "collection", "label": "Collection" },
        {
          "type": "range",
          "id": "count",
          "label": "Products to show",
          "min": 4,
          "max": 12,
          "step": 1,
          "default": 5
        }
      ]
    }
  ],
  "presets": [{ "name": "Collection Landing Page" }]
}
```
