# Inline Styles Report

## about.html

**Total Inline Style Blocks**: 7

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

## book-a-meeting.html

**Total Inline Style Blocks**: 9

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.loader {
  width: 36px;
  height: 36px;
  display: block;
  margin: 15px auto;
  position: relative;
  color: #fff;
  box-sizing: border-box;
  animation: rotation 1s linear infinite;
}
.loader::after,
.loader::before {
  content: "";
  box-sizing: border-box;
  position: absolute;
  width: 18px;
  height: 18px;
  top: 50%;
  left: 50%;
  transform: scale(0.5) translate(0, 0);
  background-color: #d5e1e7;
  border-radius: 50%;
  animation: animloader 2s infinite ease-in-out;
}
.loader::before {
  background-color: #66e8fa;
  transform: scale(0.5) translate(-48px, -48px);
}

@keyframes rotation {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes animloader {
  50% {
    transform: scale(1) translate(-50%, -50%);
  }
}
```

### Style Block 9

```css

```

## career.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.gallery__career > :nth-child(odd) {
  margin-top: 4em;
}
```

## case-studies.html

**Total Inline Style Blocks**: 7

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

## categories-blog.html

**Total Inline Style Blocks**: 7

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

## categories-news.html

**Total Inline Style Blocks**: 7

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

## clients-airtel.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## clients-carrefour-mobile.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## clients-daily-telecom.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## clients-equitel.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## clients-melita.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## clients-neibo.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## clients-optima.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## clients-orange.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## clients-tele2.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## clients-telenet.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## clients-undo.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## clients-unomobile.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## clients-vodafone.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## clients-voo.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## contact.html

**Total Inline Style Blocks**: 7

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

## events.html

**Total Inline Style Blocks**: 7

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

## home.html

**Total Inline Style Blocks**: 20

### Style Block 1

```css
html {
        -webkit-text-size-adjust: 100%;
        -ms-text-size-adjust: 100%;
        font-family: sans-serif;
      }
      body {
        margin: 0;
      }
      article,
      aside,
      details,
      figcaption,
      figure,
      footer,
      header,
      hgroup,
      main,
      menu,
      nav,
      section,
      summary {
        display: block;
      }
      audio,
      canvas,
      progress,
      video {
        vertical-align: baseline;
        display: inline-block;
      }
      audio:not([controls]) {
        height: 0;
        display: none;
      }
      [hidden],
      template {
        display: none;
      }
      a {
        background-color: #0000;
      }
      a:active,
      a:hover {
        outline: 0;
      }
      abbr[title] {
        border-bottom: 1px dotted;
      }
      b,
      strong {
        font-weight: 700;
      }
      dfn {
        font-style: italic;
      }
      h1 {
        margin: 0.67em 0;
        font-size: 2em;
      }
      mark {
        color: #000;
        background: #ff0;
      }
      small {
        font-size: 80%;
      }
      sub,
      sup {
        vertical-align: baseline;
        font-size: 75%;
        line-height: 0;
        position: relative;
      }
      sup {
        top: -0.5em;
      }
      sub {
        bottom: -0.25em;
      }
      img {
        border: 0;
      }
      svg:not(:root) {
        overflow: hidden;
      }
      hr {
        box-sizing: content-box;
        height: 0;
      }
      pre {
        overflow: auto;
      }
      code,
      kbd,
      pre,
      samp {
        font-family: monospace;
        font-size: 1em;
      }
      button,
      input,
      optgroup,
      select,
      textarea {
        color: inherit;
        font: inherit;
        margin: 0;
      }
      button {
        overflow: visible;
      }
      button,
      select {
        text-transform: none;
      }
      button,
      html input[type="button"],
      input[type="reset
... (truncated)
```

### Style Block 2

```css

```

### Style Block 3

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 4

```css

```

### Style Block 5

```css

```

### Style Block 6

```css
@media only screen and (min-width: 991px) {
              /* 🚀 Navigation */
              /* BG Color */
              .nav-component .nav__wrapper {
                --dur: 0.25s;
                --ease: ease-in-out;
                transition:
                  background-color var(--dur) var(--ease),
                  border-color var(--dur) var(--ease),
                  backdrop-filter,
                  backdrop-filter var(--dur) var(--ease);
              }

              .nav-component[data-show-modules="true"] .nav__wrapper {
                background-color: transparent;
                border-color: transparent;
                -webkit-backdrop-filter: blur(0);
                backdrop-filter: blur(0);
              }

              .nav-component .nav__spr {
                --dur: 0.25s;
                --ease: ease-in-out;

                opacity: 1;
                visibility: visible;
                transition:
                  opacity var(--dur) var(--ease),
                  visibility var(--dur) var(--ease);
              }

              .nav-component[data-show-modules="true"] .nav__spr {
                opacity: 0;
                visibility: hidden;
              }

              /* Modules */
              .floating__nav-modules-outter {
                --dur: 0.3s;
                --ease: ease-in-out;

                position: fixed;
                top: 0;
                left: 50%;
                transform: translateX(-50%);
                width: 500px;
                height: 0;
                overflow: hidden;
                z-index: 12;
                transition: height var(--dur) var(--ease);
              }

              .nav-component[data-show-modules="true"]
                .floating__nav-modules-outter {
                height: 23em;
              }

              .nav-component[data-module-position="top"]
                .floating__nav-modules-outter {
                top: 3.7em;
              }

              .nav-compo
... (truncated)
```

### Style Block 7

```css

```

### Style Block 8

```css

```

### Style Block 9

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 10

```css

```

### Style Block 11

```css

```

### Style Block 12

```css
.company_info {
                position: absolute;
                left: -9999px;
                opacity: 0;
                pointer-events: none;
                visibility: hidden;
              }

              /*------------GLobal CSS-----------*/
              body {
                font-size: 1.14vw;
                overflow-x: hidden;
                -webkit-font-smoothing: antialiased;
                -moz-osx-font-smoothing: grayscale;
                font-smoothing: antialiased;
                text-rendering: optimizeLegibility;
              }

              @media screen and (min-width: 1921px) {
                body {
                  font-size: 0.75vw;
                }
              }

              @media screen and (max-width: 960px) {
                body {
                  font-size: 16px;
                }
              }

              /*------------Froms Autofil-----------*/
              input:-webkit-autofill {
                -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
                box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
              }

              /*------------Selection-----------*/
              ::selection {
                background: var(
                  --color--background-secondary
                ); /* Background color for your selection */
                color: var(
                  --color--text
                ); /* Color of the text during selection */
              }

              * {
                -webkit-tap-highlight-color: transparent !important;
              }

              /*------------Color Modes-----------*/
              [color-mode="dark"] {
                --color--background: var(--dark--background);
                --color--background-secondary: var(
                  --dark--background-secondary
                );
                --color--background-faded: var(--dark--background-faded);
                --color--text: var(--dark--text);
                --color-
... (truncated)
```

### Style Block 13

```css

```

### Style Block 14

```css

```

### Style Block 15

```css
/* ---------Navigation----- */

              .nav__module {
                visibility: hidden;
                /*clip-path: inset(50%);*/
              }

              .floating__nav-wrapper {
                clip-path: inset(50%);
                overflow: hidden;
              }

              .floating__nav-wrapper > * {
                transform: translateY(110%);
                opacity: 0;
                transition:
                  transform 0.5s,
                  opacity 0.5s;
              }

              .dropdown__wrapper .button_nav {
                border: none;
              }

              .nav__module-inner {
                transition: background 0.2s ease;
              }

              .nav__module-text {
                transition: color 0.2s ease;
              }

              .nav__module-inner.is-small .blog__thumb-arrow {
                opacity: 0;
                transform: translateX(-1.5em);
                transition:
                  opacity 0.3s ease,
                  transform 0.6s cubic-bezier(0.433, 0.001, 0.14, 1.007);
              }

              .nav__module-inner.is-small .serach__thumb-overlay {
                opacity: 0;
                transition: opacity 0.3s ease;
                background-color: var(--swatch--n-900);
              }

              .nav__module-inner.is-small .image {
                transition: transform 0.5s
                  cubic-bezier(0.433, 0.001, 0.14, 1.007);
              }

              @media only screen and (min-width: 1024px) {
                .nav__module-inner:hover {
                  background-color: #1b2123;
                }

                .nav__module-inner.is-small:hover .nav__module-text {
                  color: var(--swatch--n-300);
                }

                .nav__module-inner.is-small:hover .image {
                  transform: translateX(0.8em) rotate(16deg);
                }

                .nav__module-inner.is-small:hover .serach__thumb {

... (truncated)
```

### Style Block 16

```css

```

### Style Block 17

```css

```

### Style Block 18

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 19

```css

```

### Style Block 20

```css

```

## legal-cookie-policy.html

**Total Inline Style Blocks**: 7

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

## legal-privacy-policy.html

**Total Inline Style Blocks**: 7

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

## legal-terms-of-use.html

**Total Inline Style Blocks**: 7

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

## legal-whistleblowing-protection.html

**Total Inline Style Blocks**: 7

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

## products-ems-customer-management.html

**Total Inline Style Blocks**: 7

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

## products-ems-product-resource-management.html

**Total Inline Style Blocks**: 7

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

## products-ems-real-time-service-management-control.html

**Total Inline Style Blocks**: 7

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

## products-ems-third-party-integration.html

**Total Inline Style Blocks**: 7

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

## products-ems.html

**Total Inline Style Blocks**: 7

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

## resources-accelerating-5g-rollouts-with-cutting-edge-oss-bss-systems.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## resources-empowering-seamless-connectivity-the-future-of-oss-bss.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## resources-esim-and-5g-a-game-changer-for-mvnos-mnos.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## resources-esim-as-a-business-enabler-for-enterprises.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## resources-esim-in-connected-vehicles-and-automotive-innovation.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## resources-how-mnos-and-mvnos-are-teaming-up-to-drive-growth-innovation-in-telecom.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## resources-how-to-choose-the-right-mvne-partner-essential-services-technologies-to-look-for.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## resources-lowering-mvno-customer-acquisition-cost-cac-with-madgicx-in-meta-ads.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## resources-mvne-vs-mvna-vs-mvno-whats-the-difference-and-which-one-do-you-need.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## resources-mvno-customer-acquisition-strategies-growth-hacking-mobile-users.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## resources-mvno-mobile-virtual-network-operator-the-ultimate-guide-for-businesses.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## resources-regulatory-developments-reshaping-mvnes-mvnos-mnos-key-trends-impacts.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## resources-revolutionizing-telecom-with-next-gen-oss-bss-solutions.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## resources-streamlining-esim-adoption-effortels-oss-bss-solutions-for-efficient-deployment.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## resources-the-mvno-surge-a-decade-of-disrupting-telecoms-globally.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## resources-the-rise-of-iot-focused-mvnos-how-smart-connectivity-is-reshaping-industries.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## resources-the-role-of-ai-and-automation-in-modernizing-oss-bss.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## resources-top-10-countries-to-launch-an-mvno-in-2025.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.share__buttons-wrap:hover .share__butons-bg {
  opacity: 0.45;
}
```

## services.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.services-cards .col-66 {
  width: 60%;
}

.services-cards .col-33 {
  width: 40%;
}

.services-cards .large__card {
  min-height: 28em;
}

@media screen and (max-width: 780px) {
  .services-cards .col-33,
  .services-cards .col-66 {
    width: 100%;
  }
}
```

## solutions-mno-mobile-network-operator.html

**Total Inline Style Blocks**: 7

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

## solutions-mvno-launchpad.html

**Total Inline Style Blocks**: 8

### Style Block 1

```css
html{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:sans-serif}body{margin:0}article,aside,details,figcaption,figure,footer,header,hgroup,main,menu,nav,section,summary{display:block}audio,canvas,progress,video{vertical-align:baseline;display:inline-block}audio:not([controls]){height:0;display:none}[hidden],template{display:none}a{background-color:#0000}a:active,a:hover{outline:0}abbr[title]{border-bottom:1px dotted}b,strong{font-weight:700}dfn{font-style:italic}h1{margin:.67em 0;font-size:2em}mark{color:#000;background:#ff0}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sup{top:-.5em}sub{bottom:-.25em}img{border:0}svg:not(:root){overflow:hidden}hr{box-sizing:content-box;height:0}pre{overflow:auto}code,kbd,pre,samp{font-family:monospace;font-size:1em}button,input,optgroup,select,textarea{color:inherit;font:inherit;margin:0}button{overflow:visible}button,select{text-transform:none}button,html input[type=button],input[type=reset]{-webkit-appearance:button;cursor:pointer}button[disabled],html input[disabled]{cursor:default}button::-moz-focus-inner,input::-moz-focus-inner{border:0;padding:0}input{line-height:normal}input[type=checkbox],input[type=radio]{box-sizing:border-box;padding:0}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{height:auto}input[type=search]{-webkit-appearance:none}input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-decoration{-webkit-appearance:none}legend{border:0;padding:0}textarea{overflow:auto}optgroup{font-weight:700}table{border-collapse:collapse;border-spacing:0}td,th{padding:0}@font-face{font-family:webflow-icons;src:url(data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBiUAAAC8AAAAYGNtYXDpP+a4AAABHAAAAFxnYXNwAAAAEAAAAXgAAAAIZ2x5ZmhS2XEAAAGAAAADHGhlYWQTFw3HAAAEnAAAADZoaGVhCXYFgQAABNQAAAAkaG10eCe4A1oAAAT4AAAAMGxvY2EDtALGAAAFKAAAABptYXhwABAAPgAABUQAAAAgbmFtZSoCsMsAAAVkAAABznB
... (truncated)
```

### Style Block 2

```css
/* Hero */
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}

/*----Animations css----*/
[data-trigger="stagger"] > * {
  opacity: 0;
}

.nav__inner {
  perspective: 1500px; /* Apply perspective to the parent container */
}

.nav__inner > * {
  transform: translateY(-170%);
}

.nav__inner > .dropdown__wrapper {
  transform: translateX(-50%) translateY(-170%);
}

[data-trigger="fade-in-small"] {
  opacity: 0; /* Matches autoAlpha: 0 */
  visibility: hidden; /* Ensures elements are hidden until GSAP takes control */
}

[data-trigger="clip-in"] {
  clip-path: inset(50% round 36px);
}

/* Hide elements before animation, except for Safari */
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}

/*text animation*/
.line {
  overflow: hidden;
  perspective: 1500px;
  perspective-origin: 0 0;
  padding-bottom: 0.2em;
  margin-top: -0.2em;
  transform: perspective(1500px) translatey(0.2em);
}

@media screen and (min-width: 780px) {
  .flex-section.centered .flex-vertical {
    align-items: center;
  }
}

/* Lenis CSS Basic */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}
```

### Style Block 3

```css
@media only screen and (min-width: 991px) {
    /* 🚀 Navigation */
    /* BG Color */
    .nav-component .nav__wrapper {
      --dur: 0.25s;
      --ease: ease-in-out;
      transition: background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease), backdrop-filter,
        backdrop-filter var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__wrapper {
      background-color: transparent;
      border-color: transparent;
      -webkit-backdrop-filter: blur(0);
      backdrop-filter: blur(0);
    }

    .nav-component .nav__spr {
      --dur: 0.25s;
      --ease: ease-in-out;

      opacity: 1;
      visibility: visible;
      transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .nav__spr {
      opacity: 0;
      visibility: hidden;
    }

    /* Modules */
    .floating__nav-modules-outter {
      --dur: 0.3s;
      --ease: ease-in-out;

      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 500px;
      height: 0;
      overflow: hidden;
      z-index: 12;
      transition: height var(--dur) var(--ease);
    }

    .nav-component[data-show-modules="true"] .floating__nav-modules-outter {
      height: 23em;
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter {
      top: 3.7em;
    }

    .nav-component[data-module-position="bottom"] .floating__nav-modules-outter {
      top: 100%;
      transform: translate(-50%, calc(-100% - 4em));
    }

    .nav-component[data-module-position="top"] .floating__nav-modules-outter .floating__nav-modules{
      top: .13em;
      bottom: auto;
      left: .13em;
      right: .13em;
    }
  }

  /* Overlay */
  .nav-component .nav__overlay {
    --dur: 0.4s;
    --ease: ease-in-out;

    display: block;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
... (truncated)
```

### Style Block 4

```css
.m-nav__links {
  clip-path: inset(0 0 100% 0);
  will-change: clip-path; /* Optimizes performance during animation */
  overflow: hidden; /* Ensures contents don't spill out */
}

.m-nav__links .m-nav__wrap {
  transform: translateY(50px); /* Initial x position for collapsed state */
  opacity: 0;
}

.mobile_nav .button_main {
  height: 2.2em;
  padding: 0 0.65em;
  border-radius: 0.5em;
}
```

### Style Block 5

```css
.company_info {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
 }

  /*------------GLobal CSS-----------*/
  body {
    font-size: 1.14vw;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  @media screen and (min-width: 1921px) {
    body {
      font-size: 0.75vw;
    }
  }


  @media screen and (max-width: 960px) {
    body {
      font-size: 16px;
    }
  }

  /*------------Froms Autofil-----------*/
  input:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
    box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
  }

  /*------------Selection-----------*/
  ::selection {
    background:  var(--color--background-secondary); /* Background color for your selection */
    color: var(--color--text); /* Color of the text during selection */
  }


  *{
    -webkit-tap-highlight-color: transparent !important;
  }

  /*------------Color Modes-----------*/
  [color-mode="dark"] {
    --color--background: var(--dark--background);
    --color--background-secondary: var(--dark--background-secondary);
    --color--background-faded: var(--dark--background-faded);
    --color--text: var(--dark--text);
    --color--text-body: var(--dark--text-body);
    --color--index: var(--dark--index);
    --color--accent: var(--dark--accent);
    --color--text-accent: var(--dark--text-accent);
    --color--faded-color: var(--dark--faded-color);
    --color--button-bg: var(--dark--button-bg);
    --color--button-bg-hover: var(--dark--button-bg-hover);
    --color--button-text: var(--dark--button-text);
    --color--button-border: var(--dark--button-border);
    .p-body, .p-small, p {font-weight: 400;}
    .button-text, button-text-ap {font-weight: 400;}
    .dotted-bg {background-image: url(https://cdn.prod.website-files.com/66e53bf67b6fc1646ce0777e/6762a102
... (truncated)
```

### Style Block 6

```css
/* ---------Navigation----- */

  .nav__module {
    visibility:hidden;
    /*clip-path: inset(50%);*/
  }

  .floating__nav-wrapper{
    clip-path: inset(50%);
    overflow: hidden;
  }

  .floating__nav-wrapper > * {
    transform: translateY(110%);
    opacity: 0;
    transition: transform 0.5s, opacity 0.5s;
  }

  .dropdown__wrapper .button_nav {
    border:none;
  }


  .nav__module-inner {
    transition:background 0.2s ease;
  }

  .nav__module-text {
    transition:color 0.2s ease;
  }

  .nav__module-inner.is-small .blog__thumb-arrow {
    opacity:0;
    transform:translateX(-1.5em);
    transition:opacity 0.3s ease, transform 0.6s cubic-bezier(.433, .001, .14, 1.007);
  }

  .nav__module-inner.is-small .serach__thumb-overlay {
    opacity:0;
    transition:opacity 0.3s ease;
    background-color:var(--swatch--n-900);
  }

  .nav__module-inner.is-small .image{
    transition:transform 0.5s cubic-bezier(.433, .001, .14, 1.007);
  }

  @media only screen and (min-width: 1024px) {


    .nav__module-inner:hover {
      background-color:#1B2123;
    }

    .nav__module-inner.is-small:hover .nav__module-text{
      color:var(--swatch--n-300)
    }

    .nav__module-inner.is-small:hover .image{
      transform:translateX(0.8em) rotate(16deg);
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2em;
    }

    .nav__module-inner.is-small:hover .serach__thumb{
      border-radius:2.5em;
    }

    .nav__module-inner.is-small:hover .blog__thumb-arrow {
      opacity:1;
      transform:translateX(0em);
    }

    .nav__module-inner.is-small:hover .serach__thumb-overlay {
      opacity:1;
      transform:translateX(0em);
    }
  }



  /*---------Buttons General---------*/
  .button_main .arrow-wrap {
    transition: width 0.65s cubic-bezier(.579, .001, 0, 1.007);
    will-change: width;
    min-width: 2.7em;
    width: 2.7em; /* Explicit default width */
  }

  .button_main .arrow-parent {
    transition: transform 0.65s cubic-bezier(.5
... (truncated)
```

### Style Block 7

```css
.contact__unlock .et__card {
  padding-left: 0px;
  min-height: auto;
}
```

### Style Block 8

```css
.comming-soon .flex-horizontal,
.comming-soon .card__visual-wrap,
.comming-soon .flex-vertical {
  transition: opacity 0.3s ease;
}

.et__card.comming-soon:hover .flex-horizontal,
.et__card.comming-soon:hover .card__visual-wrap,
.et__card.comming-soon:hover .flex-vertical {
  opacity: 0.3;
}
```
