# Asset Replacement Audit

## Overview

This document lists all images, SVGs, and graphics that need to be replaced with CoilShield-specific assets. All current assets are Effortel (telecom) placeholders.

## Priority: High

All assets should be replaced before production launch to ensure brand consistency.

---

## 1. Logo Files

### Current Effortel Logos (MUST REPLACE)

- `public/assets/images/logos/66e55b9f58de957ca8d85785_Effortel_logo.svg` - Effortel logo
- `public/assets/images/logos/67879b7ded4dcdcfe6623659_LogoLight.svg` - Light logo variant
- `public/assets/images/logos/6787a3ad95199bfabb23a602_Logo-dark.svg` - Dark logo variant

### CoilShield Logo (Already Exists)

- `public/assets/images/logos/coilshield-logo.svg` - ✅ Keep this

**Action:** Remove Effortel logo files, ensure CoilShield logo is used everywhere.

---

## 2. Client Logos (Telecom Companies - MUST REPLACE)

**File:** `src/data/clients.ts`

All client logos are currently telecom company logos that need to be replaced with HVAC/coil protection case study logos or removed:

1. **Melita** → Replace with CoilShield client logo
   - Current: `/assets/images/graphics/67e1212ca4365330f663f8c0_Melita Study.png`
   - New: CoilShield client logo (e.g., "Coastal Facility")

2. **Tele2** → Replace with CoilShield client logo
   - Current: `/assets/images/graphics/67e11b39b648a9728ded24e9_Tele.png`
   - New: CoilShield client logo (e.g., "Agricultural Operation")

3. **Equitel** → Replace with CoilShield client logo
   - Current: `/assets/images/graphics/6752d7db38482a35156c0fd4_Equitel.png`
   - New: CoilShield client logo (e.g., "Houston Residential")

4. **Carrefour Mobile** → Replace with CoilShield client logo
   - Current: `/assets/images/graphics/6752d7e52ad7b45b19c8cb31_Carrefour.png`
   - New: CoilShield client logo (e.g., "Commercial Portfolio")

5. **UNDO** → Replace with CoilShield client logo
   - Current: `/assets/images/graphics/6752d7ec4783956b48bb26c3_UNDO.png`
   - New: CoilShield client logo (e.g., "New Construction")

6. **Voo** → Replace with CoilShield client logo
   - Current: `/assets/images/graphics/6752dcc91b9e40ea2fe682a1_VooWhite.png`
   - New: CoilShield client logo (e.g., "Hotel Chain")

7. **Telenet** → Replace with CoilShield client logo
   - Current: `/assets/images/graphics/6752d7f971d47e77229e13e4_Telenet.png`
   - New: CoilShield client logo (e.g., "Multi-Unit Complex")

8. **Orange** → Replace with CoilShield client logo
   - Current: `/assets/images/graphics/6757fcf094067954377090eb_Orange-white.png`
   - New: CoilShield client logo (e.g., "Restaurant Chain")

9. **Airtel** → Replace with CoilShield client logo
   - Current: `/assets/images/graphics/6752d80720f8115ea3543b4d_Airtel.png`
   - New: CoilShield client logo (e.g., "Indoor Pool Facility")

10. **Neibo** → Replace with CoilShield client logo
    - Current: `/assets/images/graphics/6752d80e4783956b48bb3cc9_Neibo.png`
    - New: CoilShield client logo (e.g., "School District")

11. **Vodafone** → Replace with CoilShield client logo
    - Current: `/assets/images/graphics/6752d814fa6a47810cc73593_Vodaphone.png`
    - New: CoilShield client logo (e.g., "Healthcare Facility")

12. **Daily Telecom** → Replace with CoilShield client logo
    - Current: `/assets/images/graphics/6752d81b86a183f92de1918b_Daily Telecom.png`
    - New: CoilShield client logo (e.g., "Data Center")

13. **Optima** → Replace with CoilShield client logo
    - Current: `/assets/images/graphics/6752d8226eba80a169b7ce36_Optima.png`
    - New: CoilShield client logo (e.g., "HVAC Contractor")

14. **UnoMobile** → Replace with CoilShield client logo
    - Current: `/assets/images/graphics/6752d82a1ee6f65950137fe4_UnoMobile.png`
    - New: CoilShield client logo (e.g., "Manufacturing Facility")

**Action:** Replace all telecom company logos with CoilShield client logos or generic HVAC facility logos.

---

## 3. Product Images (Telecom-Related - MUST REPLACE)

**File:** `src/data/products.ts`

1. **Sacrificial Anode System**
   - Current: `/assets/images/graphics/67ac8e027344101ba0af66b0_Billing.png` (telecom billing image)
   - New: CoilShield sacrificial anode product image

2. **ICCP Device**
   - Current: `/assets/images/graphics/67ac8e027344101ba0af66b0_Billing.png` (same telecom billing image)
   - New: CoilShield ICCP device product image

**Action:** Replace with actual product photos of CoilShield systems.

---

## 4. Component Images (Telecom/MVNO-Related - MUST REPLACE)

### MVNO/MNO Related Images

1. **MVNO Pretty Image Section**
   - File: `src/components/mvno/MVNOPrettyImageSection.astro`
   - Desktop: `/assets/images/graphics/67b5a2cf02a891888ff4796e_AntennaDesk.avif` (antenna image)
   - Mobile: `/assets/images/graphics/67b5a37ebb4c7ab72c4fe05a_AntennaMob.avif` (antenna image)
   - **Action:** Replace with HVAC coil protection imagery

2. **MNO Pretty Image Section**
   - File: `src/components/mno/MNOPrettyImageSection.astro`
   - Desktop: `/assets/images/graphics/67922ad04e4d87cb081fb4ad_MNO.avif` (MNO/telecom image)
   - Mobile: `/assets/images/graphics/67c5b40f045b1dbade85bd9f_MnoMobile.jpg` (MNO/telecom image)
   - **Action:** Replace with HVAC coil protection imagery

3. **ICCP Pretty Image Section**
   - File: `src/components/iccp/ICCPPrettyImageSection.astro`
   - Desktop: `/assets/images/graphics/67922ad04e4d87cb081fb4ad_MNO.avif` (MNO/telecom image)
   - Mobile: `/assets/images/graphics/67c5b40f045b1dbade85bd9f_MnoMobile.jpg` (MNO/telecom image)
   - **Action:** Replace with ICCP device imagery

**Note:** These components may not be used on the current site, but if they are, they need CoilShield imagery.

---

## 5. Hero Section Images

### About Page Hero

- File: `src/pages/about.astro`
- Current: `/assets/images/graphics/67da9d866eab312a663221f1_About_hero.avif`
- **Action:** Verify this is CoilShield-appropriate, replace if Effortel-related

### Team Member Photos

- File: `src/pages/about.astro`
- Current team photos appear to be real people (Arkadi, Jo, Martin, Laurent, Emanuil)
- **Action:** Verify these are actual CoilShield team members, keep if correct

---

## 6. Icon Files

**Location:** `public/assets/images/icons/` (124 SVG files)

**Action:** Audit all icons to ensure they're generic/appropriate for HVAC protection. Replace any telecom-specific icons (antennas, mobile devices, etc.) with HVAC/coil protection icons.

---

## 7. Graphics Directory

**Location:** `public/assets/images/graphics/` (169 files: 57 webp, 52 png, 26 avif, etc.)

**Action:** Comprehensive audit needed. Many files may be generic and reusable, but all telecom/MVNO-specific graphics must be replaced.

**Key Files to Check:**

- Any files with "MVNO", "MNO", "telecom", "antenna", "billing" in filename
- Any files with telecom company names
- Hero images, section backgrounds, decorative graphics

---

## 8. Rive Animation Files

**Location:** Various components use `.riv` files for animations

**Action:** Verify Rive animations are CoilShield-appropriate. Replace any Effortel/telecom-themed animations.

**Example:**

- `src/components/layout/Footer.astro` uses: `/assets/images/graphics/67eabe04da3f942ebdcfe3b9_home___bento___business_plan (1).riv`
- **Action:** Verify this animation is appropriate for CoilShield

---

## Replacement Strategy

### Phase 1: Critical Replacements (Before Launch)

1. ✅ Logo files (Effortel → CoilShield)
2. ✅ Client logos (telecom → HVAC clients)
3. ✅ Product images (telecom → CoilShield products)
4. ✅ Hero section images (if Effortel-related)

### Phase 2: Component Images (Before Launch)

1. MVNO/MNO component images
2. Section background images
3. Decorative graphics

### Phase 3: Icons & Graphics (Post-Launch if Needed)

1. Icon audit and replacement
2. Generic graphics review
3. Rive animation updates

---

## Next Steps

1. **Provide CoilShield Assets:**
   - Product photos (Sacrificial Anode, ICCP Device)
   - Client logos (or generic HVAC facility logos)
   - Hero images
   - Section graphics
   - Icons (if needed)

2. **Update Image References:**
   - Update `src/data/clients.ts` with new logo paths
   - Update `src/data/products.ts` with new product image paths
   - Update component files with new image paths

3. **Remove Old Assets:**
   - Delete Effortel logo files
   - Archive or delete unused telecom images

---

## Notes

- All image paths are relative to `public/assets/images/`
- Some images may be used in multiple places - update all references
- Consider using Astro's image optimization for new assets
- Ensure all new images have proper alt text for accessibility
- Test all image replacements across different screen sizes

---

**Last Updated:** 2025-01-01
**Status:** Awaiting CoilShield assets for replacement
