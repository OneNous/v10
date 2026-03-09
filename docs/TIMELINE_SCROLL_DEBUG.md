# Timeline Scroll Debug Guide

## Issue

Timeline scroll animation is not working - the horizontal scroll isn't happening when scrolling the page.

## Root Cause Analysis

The timeline scroll is handled by Webflow's interaction system via the `data-w-id` attribute. For it to work, we need:

1. ✅ **Webflow scripts loaded** - jQuery + Webflow core scripts
2. ✅ **data-w-id attribute present** - `"2c3a4686-1dc7-1176-1e02-3cfc5461978a"`
3. ✅ **Webflow interactions initialized** - `Webflow.require('ix2').init()`
4. ⚠️ **Timing** - Scripts must be fully loaded before initialization

## Changes Made

### 1. Improved Webflow Initialization Timing

**Problem**: Webflow scripts might not be fully loaded when we try to initialize.

**Solution**:

- Wait for `window.load` event (not just `DOMContentLoaded`)
- Add retry logic with longer delays
- Add better error logging to see what's happening

**File**: `src/scripts/webflow-init.ts`

```typescript
// Now waits for window.load event and has better retry logic
window.addEventListener("load", () => {
  setTimeout(checkWebflow, 300);
});
```

### 2. Delayed Initialization in Page Scripts

**Problem**: Initializing Webflow too early, before scripts are ready.

**Solution**: Add 500ms delay before calling `initWebflowInteractions()`

**Files**:

- `src/scripts/init-page-scripts.ts`
- `src/scripts/init-page-scripts-optimized.ts`

### 3. Script Loading Order

**Problem**: Scripts might be loading asynchronously.

**Solution**: Removed `defer` attribute - scripts now load synchronously (matching reference)

**File**: `src/layouts/BaseLayout.astro`

## Debugging Steps

### 1. Check Console for Errors

Open browser console and look for:

- `✅ Webflow interactions initialized (ix2)` - Success!
- `Webflow not available, retrying...` - Scripts not loaded yet
- `Webflow interaction engine (ix2) not available` - Engine not found
- Any CORS or network errors loading scripts

### 2. Verify Webflow is Available

In browser console, type:

```javascript
window.Webflow;
```

Should return an object (not `undefined`).

### 3. Check Interaction Engine

```javascript
window.Webflow.require("ix2");
```

Should return an object with `init()` method.

### 4. Verify data-w-id Attribute

In browser DevTools, find `.sticky__trigger` element and check:

```html
<div
  data-w-id="2c3a4686-1dc7-1176-1e02-3cfc5461978a"
  class="sticky__trigger"
></div>
```

### 5. Check Script Loading

In Network tab, verify these scripts loaded successfully:

- `jquery-3.5.1.min.dc5e7f18c8.js`
- `webflow.schunk.7fe095dc13b731cf.js`
- `webflow.3d216da1.f2caef7adc997eb1.js`

## Potential Issues

### Issue 1: Scripts Not Loading

**Symptoms**: Console shows "Webflow not available, retrying..."
**Causes**:

- CORS issues with CDN
- Network problems
- Script URLs incorrect

**Fix**: Check Network tab, verify scripts load with 200 status

### Issue 2: Wrong Site ID

**Symptoms**: Webflow loads but interactions don't work
**Causes**:

- Webflow scripts are site-specific
- The `data-w-id` might be from a different site

**Fix**: Verify site ID matches: `66e53bf67b6fc1646ce0777e`

### Issue 3: Timing Issues

**Symptoms**: Intermittent - works sometimes, not others
**Causes**:

- Initializing too early
- Race conditions

**Fix**: Already addressed with `window.load` event and delays

### Issue 4: Missing Interaction Definition

**Symptoms**: Webflow initializes but scroll doesn't happen
**Causes**:

- The interaction definition might not be in the compiled scripts
- The `data-w-id` doesn't match any compiled interaction

**Fix**: This would require checking the Webflow scripts or using Webflow Designer to verify

## Next Steps if Still Not Working

1. **Check if Webflow scripts are actually loading**
   - Open Network tab
   - Reload page
   - Verify all 3 scripts load successfully

2. **Manually initialize in console**

   ```javascript
   if (window.Webflow && window.Webflow.require("ix2")) {
     window.Webflow.require("ix2").init();
   }
   ```

   - If this makes it work, it's a timing issue
   - If it doesn't, the interaction might not be in the scripts

3. **Check for JavaScript errors**
   - Any errors in console?
   - Do they prevent Webflow from loading?

4. **Verify HTML structure matches reference**
   - Compare our HTML structure with reference
   - Ensure all classes and attributes match exactly

5. **Test with reference HTML directly**
   - Open reference HTML file in browser
   - Does timeline scroll work there?
   - If yes, compare what's different

## Expected Behavior

When working correctly:

1. Page loads
2. Webflow scripts load (jQuery → Webflow core)
3. `initWebflowInteractions()` is called
4. Webflow finds `data-w-id="2c3a4686-1dc7-1176-1e02-3cfc5461978a"`
5. Interaction is initialized
6. As you scroll down, cards scroll horizontally
7. Progress indicator animates

## Current Status

✅ Scripts loading synchronously
✅ Better initialization timing
✅ Improved error logging
⚠️ Need to test in browser to verify it works
