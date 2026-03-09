# Evaporator Coil Placeholder Images for Products

Use these sources for placeholder images of evaporator coils (HVAC). Replace the placeholder files in `public/assets/images/products/` with real evap coil photos.

---

## Free Image Sources

| Source                        | Link                                                                                                           | License                            |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| **Unsplash**                  | [unsplash.com/s/photos/evaporator-coil](https://unsplash.com/s/photos/evaporator-coil)                         | Free, no attribution required      |
| **Unsplash HVAC**             | [unsplash.com/s/photos/hvac](https://unsplash.com/s/photos/hvac)                                               | Free                               |
| **Unsplash Air conditioning** | [unsplash.com/s/photos/air-conditioning](https://unsplash.com/s/photos/air-conditioning)                       | Free                               |
| **Freepik**                   | [freepik.com/free-photos-vectors/evaporator-coil](https://www.freepik.com/free-photos-vectors/evaporator-coil) | Free with attribution (or premium) |
| **Pexels**                    | Search "HVAC coil" or "evaporator"                                                                             | Free                               |

---

## Suggested Unsplash URLs (Hotlink)

You can use these directly as `imageUrl` for quick placeholders (Unsplash allows hotlinking):

```
# Air conditioner unit (outdoor)
https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80

# HVAC / industrial (search and pick from unsplash.com/s/photos/hvac)
# Replace {photo_id} with an actual ID from Unsplash
https://images.unsplash.com/photo-{photo_id}?w=800&q=80
```

**To find photo IDs:** Open an Unsplash image → copy from URL (e.g. `photo-1234567890-abcdef`).

---

## Add to Project

Product images are wired to `public/assets/images/products/`:

| File                        | Used by           |
| --------------------------- | ----------------- |
| `evap-coil-minisplit.png`   | Minisplit Anode   |
| `evap-coil-residential.png` | Residential Anode |
| `evap-coil-commercial.png`  | Commercial Anode  |
| `evap-coil-iccp.png`        | ICCP Device       |

1. **Download images** from Unsplash/Freepik (800×600 or 800×800 works well)
2. **Replace** the placeholder files in `public/assets/images/products/` with real evap coil photos
3. Keep the same filenames or update `src/data/products.ts` `EVAP_COIL_IMAGES` if you rename

When Shopify is configured, product images come from Shopify; these are for the static fallback in `products.ts`.
