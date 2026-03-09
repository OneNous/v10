# ChatGPT split images

Each source image (2×2 grid with white dividers) was split into 4 images with **no white border** included. Images are organized **by part**:

| Folder | Contents                                                                 |
| ------ | ------------------------------------------------------------------------ |
| **1/** | All top-left quadrants (50corrosioncopper.png, 80corrosioncopper.png, …) |
| **2/** | All top-right quadrants                                                  |
| **3/** | All bottom-left quadrants                                                |
| **4/** | All bottom-right quadrants                                               |

Same filename across 1–4 = same original image (e.g. `50corrosioncopper.png` in 1, 2, 3, and 4).

- **Split new sources:** `node scripts/split-chatgpt-images.mjs`
- **Reorganize by part (1s, 2s, 3s, 4s):** `node scripts/reorganize-chatgpt-by-part.mjs`

