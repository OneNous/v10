# CSS Investigation Report: Nav Dropdowns & BSS/OSS Capabilities

## Investigation Date

2025-11-29

## 1. Navigation Menu Dropdowns

### Current Implementation

**Files:**

- `src/styles/webflow-nav.css` - Main nav dropdown styles
- `src/styles/global.css` - Nav module visibility and wrapper styles
- `src/styles/webflow-framework.css` - Base nav module container styles

### Key CSS Classes

#### `.nav__module`

- **Location**: `global.css` (line 500)
- **Current**: `visibility: hidden;`
- **Reference**: Matches reference HTML (line 13725)
- **Status**: ✅ Correct

#### `.floating__nav-wrapper`

- **Location**: `global.css` (line 504)
- **Current**:
  ```css
  clip-path: inset(50%);
  overflow: hidden;
  ```
- **Reference**: Matches reference HTML (line 13730)
- **Status**: ✅ Correct

#### `.floating__nav-wrapper > *`

- **Location**: `global.css` (line 486)
- **Current**:
  ```css
  transform: translateY(110%);
  opacity: 0;
  transition:
    transform 0.5s,
    opacity 0.5s;
  ```
- **Reference**: Matches reference HTML (line 13735)
- **Status**: ✅ Correct

#### `.floating__nav-modules-outter`

- **Location**: `webflow-nav.css` (line 38) and `webflow-framework.css` (line 8298)
- **Issue**: ⚠️ **DUPLICATE DEFINITIONS**
  - `webflow-nav.css`: Fixed positioning, width: 500px, height transitions
  - `webflow-framework.css`: Absolute positioning, different top value
- **Reference**: Reference HTML uses fixed positioning with transitions
- **Status**: ⚠️ **CONFLICT** - `webflow-nav.css` version is correct for dropdown behavior

#### `.floating__nav-modules`

- **Location**: `webflow-framework.css` (line 8056)
- **Current**: Has backdrop-filter, background-color, border-radius
- **Reference**: Matches reference HTML (line 8080)
- **Status**: ✅ Correct

### Issues Found

1. **Duplicate `.floating__nav-modules-outter` definitions**
   - `webflow-nav.css` has the correct fixed positioning with transitions
   - `webflow-framework.css` has conflicting absolute positioning
   - **Action Needed**: Remove or override the `webflow-framework.css` version

2. **Nav module inner hover states**
   - **Location**: `global.css` (line 503)
   - **Current**: Has hover styles for `.nav__module-inner`
   - **Reference**: Matches reference HTML (line 13775)
   - **Status**: ✅ Correct

---

## 2. BSS/OSS Capabilities Slider

### Current Implementation

**Files:**

- `src/styles/webflow-framework.css` - Main slider styles
- `src/styles/custom.css` - Additional slider styles (⚠️ CONFLICTS)

### Key CSS Classes

#### `.pretty__slider`

- **Location**: `webflow-framework.css` (line 5747)
- **Current**: Has grid-gap, border-radius, height: 35em, overflow: hidden
- **Reference**: Matches reference HTML (line 5771)
- **Status**: ✅ Correct

#### `.pretty__button-outter`

- **Location**: `webflow-framework.css` (line 6175)
- **Current**:
  ```css
  width: 20%;
  transition: width 0.65s cubic-bezier(0.632, -0.005, 0, 1.007);
  position: static;
  ```
- **Reference**: Matches reference HTML (line 6199)
- **Status**: ✅ Correct

#### `.pretty__button-outter.active`

- **Location**: `webflow-framework.css` (line 6186)
- **Current**: `width: 40%;`
- **Reference**: Matches reference HTML (line 6210)
- **Status**: ✅ Correct

#### `.pretty__content-wrap`

- **Location**: `webflow-framework.css` (line 5844)
- **Current**:
  ```css
  pointer-events: none;
  height: 31.37em;
  position: absolute;
  inset: 3.625em 0% 0%;
  ```
- **Reference**: Matches reference HTML (line 5868)
- **Status**: ✅ Correct

#### `.pretty__content__bg`

- **Location**: ⚠️ **DUPLICATE DEFINITIONS**
  - `webflow-framework.css` (line 6702): Base styles, `inset: auto 0% 0%;`
  - `custom.css` (line 159): Additional styles with `opacity: 0`, `transition: opacity`
- **Reference**: Reference HTML (line 6726) only has base styles, no opacity/transition
- **Status**: ⚠️ **CONFLICT** - `custom.css` adds functionality but may override base styles

#### `.pretty__time-line`

- **Location**: ⚠️ **DUPLICATE DEFINITIONS**
  - `webflow-framework.css` (line 5836): `width: 0%`, `height: 100%`, `position: absolute`, `inset: 0%`
  - `custom.css` (line 176): `width: 0`, `height: 2px`, `position: absolute`, `bottom: 0`, `left: 0`
- **Reference**: Reference HTML (line 5860) matches `webflow-framework.css` version
- **Status**: ⚠️ **CONFLICT** - `custom.css` version is incorrect (should be full height, not 2px)

### Issues Found

1. **Duplicate `.pretty__content__bg` definitions**
   - `webflow-framework.css`: Base positioning and background
   - `custom.css`: Adds opacity and transition (not in reference)
   - **Action Needed**: Verify if opacity/transition is needed for functionality, or remove from `custom.css`

2. **Duplicate `.pretty__time-line` definitions**
   - `webflow-framework.css`: Correct (full height, absolute positioning)
   - `custom.css`: Incorrect (2px height, different positioning)
   - **Action Needed**: Remove incorrect definition from `custom.css`

3. **Missing active state for `.pretty__time-line`**
   - `custom.css` has `.pretty__button-outter.active .pretty__time-line { width: 100%; }`
   - This is correct functionality but should be verified against reference

---

## Recommendations

### Priority 1: Fix Conflicts

1. **Remove duplicate `.floating__nav-modules-outter` from `webflow-framework.css`**
   - Keep the version in `webflow-nav.css` (fixed positioning with transitions)

2. **Remove duplicate `.pretty__time-line` from `custom.css`**
   - Keep the version in `webflow-framework.css` (correct full-height styling)
   - Move the active state rule to `webflow-framework.css` if needed

3. **Review `.pretty__content__bg` in `custom.css`**
   - Check if opacity/transition is needed for slider functionality
   - If not in reference HTML, consider removing or documenting why it's needed

### Priority 2: Verify Functionality

1. Test nav dropdown animations
   - Verify `.floating__nav-wrapper > *` animations work correctly
   - Verify module visibility toggles work

2. Test BSS/OSS slider
   - Verify button width transitions on active state
   - Verify content wrap positioning
   - Verify time-line animation

### Priority 3: Code Organization

1. Consolidate nav dropdown CSS
   - Ensure all nav dropdown styles are in `webflow-nav.css` or `global.css`
   - Remove duplicates from `webflow-framework.css`

2. Consolidate slider CSS
   - Ensure all slider styles are in `webflow-framework.css`
   - Remove conflicting definitions from `custom.css`

---

## Files to Modify

1. `src/styles/webflow-framework.css`
   - Remove or comment out `.floating__nav-modules-outter` (line 8298)
   - Add `.pretty__button-outter.active .pretty__time-line { width: 100%; }` if needed

2. `src/styles/custom.css`
   - Remove `.pretty__time-line` definition (line 176)
   - Review and potentially remove `.pretty__content__bg` opacity/transition (line 159)
   - Keep `.pretty__button-outter.active .pretty__time-line` if functionality requires it
