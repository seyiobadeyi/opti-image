---
title: "Favicon Sizes in 2026: The Four Files You Actually Need (and the 20 You Don't)"
date: "2026-09-28T10:00:00Z"
excerpt: "A modern site needs four favicon files: a 32×32 favicon.ico, an SVG icon, a 180×180 apple-touch-icon.png, and 192×192 plus 512×512 PNGs in a web manifest. Old favicon generators still spit out 20+ sizes that no current browser asks for."
keyTakeaways:
  - "favicon.ico at 32×32 still matters, because browsers and tools request /favicon.ico by default"
  - "An SVG favicon scales to every size and can switch colors for dark mode"
  - "iOS uses a 180×180 apple-touch-icon.png and ignores the rest"
  - "Android and installable web apps use 192×192 and 512×512 PNGs from the web manifest"
  - "Google Search shows favicons in results, so use a square icon larger than 48×48 that's readable when tiny"
summary: "Favicon generators still produce dozens of files for devices and browsers that no longer exist. Four files cover every current browser, phone and search engine, and they're all tiny."
faq:
  - question: "What size should a favicon be in 2026?"
    answer: "Provide a 32×32 favicon.ico for legacy requests, an SVG icon for modern browsers, a 180×180 PNG apple-touch-icon for iOS, and 192×192 and 512×512 PNGs listed in a web app manifest for Android. That covers every current browser and device."
  - question: "Does Google use my favicon in search results?"
    answer: "Yes. Google shows a site's favicon next to its search results on mobile and desktop. Google requires a square icon and recommends one larger than 48×48 px that stays recognizable at small sizes. The favicon URL must also be crawlable by Googlebot."
  - question: "Can a favicon support dark mode?"
    answer: "Yes, if it's an SVG. An SVG favicon can include a CSS prefers-color-scheme media query that swaps colors when the browser or OS is in dark mode. PNG and ICO favicons can't adapt."
---

![A row of browser tabs showing small site icons next to page titles](/image-12.png)

**A site in 2026 needs four favicon files: `favicon.ico` at 32×32, an `icon.svg`, a 180×180 `apple-touch-icon.png`, and 192×192 and 512×512 PNGs referenced from a web manifest.** That covers every current browser, iPhones, Android home screens, installable web apps and Google Search results.

If you've ever used a favicon generator, you probably got a zip with 20 or more files: `mstile-150x150.png`, `android-chrome-36x36.png`, `apple-touch-icon-57x57.png` and a `browserconfig.xml` for Windows 8 tiles. Almost all of that is for devices and browsers nobody uses anymore. It adds clutter to your project and extra lines to every page's `<head>`.

<div class="svg-stat-row" role="presentation" aria-label="The four favicon files">
<svg viewBox="0 0 700 120" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:700px;margin:32px auto;display:block">
  <style>
    .stat-num { font: 700 26px/1 system-ui,sans-serif; fill: #db5a42; }
    .stat-lbl { font: 500 12px/1 system-ui,sans-serif; fill: #374151; }
    .stat-bar { animation: fadeUp 0.6s ease-out both; }
    .stat-bar:nth-child(2) { animation-delay: 0.1s; }
    .stat-bar:nth-child(3) { animation-delay: 0.2s; }
    .stat-bar:nth-child(4) { animation-delay: 0.3s; }
    @keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
  </style>
  <g class="stat-bar">
    <rect x="15" y="20" width="155" height="70" rx="12" fill="#fdf3f1"/>
    <text x="92" y="56" text-anchor="middle" class="stat-num">32×32</text>
    <text x="92" y="78" text-anchor="middle" class="stat-lbl">favicon.ico</text>
  </g>
  <g class="stat-bar">
    <rect x="185" y="20" width="155" height="70" rx="12" fill="#fdf3f1"/>
    <text x="262" y="56" text-anchor="middle" class="stat-num">Any</text>
    <text x="262" y="78" text-anchor="middle" class="stat-lbl">icon.svg</text>
  </g>
  <g class="stat-bar">
    <rect x="355" y="20" width="155" height="70" rx="12" fill="#fdf3f1"/>
    <text x="432" y="56" text-anchor="middle" class="stat-num">180×180</text>
    <text x="432" y="78" text-anchor="middle" class="stat-lbl">apple-touch-icon.png</text>
  </g>
  <g class="stat-bar">
    <rect x="525" y="20" width="160" height="70" rx="12" fill="#fdf3f1"/>
    <text x="605" y="56" text-anchor="middle" class="stat-num">192 + 512</text>
    <text x="605" y="78" text-anchor="middle" class="stat-lbl">manifest PNGs</text>
  </g>
</svg>
</div>

## The Four Files, and What Each One Is For

### 1. favicon.ico (32×32)

Browsers, RSS readers and plenty of other tools request `/favicon.ico` from your site root automatically, whether or not you link it. If it isn't there, you get a 404 in your server logs on nearly every new visitor and a blank icon in some places.

Make it 32×32. The ICO format can hold several sizes in one file, and older guides say to pack in 16, 32 and 48. That's harmless but rarely needed, since modern browsers will pick the SVG instead. A 32×32 ICO is typically 1 to 5 KB.

### 2. icon.svg

This is the one modern browsers actually use. Chrome, Edge, Firefox and Safari all support SVG favicons. Being a vector, it's sharp at 16 px in a tab and at 64 px in a bookmark bar or high-density display, with one file.

It has one trick PNGs can't do: **dark mode**. An SVG can contain a style block like this:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <style>
    path { fill: #111827; }
    @media (prefers-color-scheme: dark) { path { fill: #f9fafb; } }
  </style>
  <path d="..."/>
</svg>
```

A dark logo that disappears on a dark tab bar is the most common favicon problem on the web. This fixes it.

Keep the SVG simple. A favicon is shown at 16 to 32 pixels, so detailed logos turn to mush. Most brands use a single letter or a simplified mark. Run it through an SVG optimizer to strip editor metadata; a clean favicon SVG is often under 1 KB.

### 3. apple-touch-icon.png (180×180)

When someone adds your site to their iPhone or iPad home screen, iOS uses this file. 180×180 is the size for current iPhones, and iOS scales it for everything else. You don't need 57, 72, 114, 120, 144 and 152 versions.

Two things to get right:

- **No transparency.** iOS fills transparent areas with black. Use a solid background color.
- **Leave padding.** iOS rounds the corners, so keep the logo within the middle 80% or so.

### 4. Manifest icons (192×192 and 512×512)

Android uses the icons listed in your web app manifest for home-screen shortcuts, and Chrome uses the 512×512 for the splash screen of an installed web app.

```json
{
  "icons": [
    { "src": "/icon-192.png", "type": "image/png", "sizes": "192x192" },
    { "src": "/icon-512.png", "type": "image/png", "sizes": "512x512" },
    { "src": "/icon-maskable-512.png", "type": "image/png", "sizes": "512x512", "purpose": "maskable" }
  ]
}
```

The maskable version is optional but worth adding. Android crops icons into circles, squircles or rounded squares depending on the phone, and a maskable icon keeps the logo inside a safe zone (the central 80%) with a full-bleed background, so nothing gets clipped.

## The HTML

Five lines cover it:

```html
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/manifest.webmanifest">
<meta name="theme-color" content="#ffffff">
```

The `sizes="32x32"` on the ICO line matters. Without it, Chrome has historically preferred the ICO over the SVG.

If you use Next.js with the App Router, you don't write these by hand. Put `favicon.ico`, `icon.svg` (or `icon.png`) and `apple-icon.png` in the `app/` folder and Next generates the tags for you.

## What You Can Delete

If your project has any of these, they can go:

- `mstile-*.png` and `browserconfig.xml`: Windows 8 and 10 Start menu tiles, which Edge dropped support for.
- `apple-touch-icon-57x57.png` through `152x152`: old iOS sizes. The single 180×180 file covers them.
- `android-chrome-36x36.png` up to `144x144`: the manifest's 192 and 512 are enough.
- `safari-pinned-tab.svg` with `mask-icon`: Safari pinned tabs now use the regular favicon.
- `favicon-16x16.png` and `favicon-32x32.png`: the SVG and ICO cover these.

## Google Search Favicons

Google shows your favicon next to your site name in search results, which makes it one of the few images that appears before anyone even visits you. Google's guidance is that it must be square, should be larger than 48×48 px (96×96 or 144×144 are safe choices, and SVG works too), must be crawlable by Googlebot, and should represent your brand. Your `icon.svg` or a 96×96 PNG both work.

Changes can take days or weeks to appear in results. If Google is still showing an old icon, check that the favicon URL isn't blocked in `robots.txt`.

## Making the Files

Start with a square master image at 512×512 or larger, or an SVG. Then:

1. [Resize](/resize) it to 180, 192 and 512 px squares, and a 32 px version for the ICO.
2. Flatten the apple-touch-icon onto a solid background.
3. [Convert](/convert) the 32 px version to ICO.
4. [Compress](/compress) the PNGs. A 512×512 icon should be well under 50 KB; flat logos often come in under 10 KB.

Four files, five lines of HTML, and your site looks right in every tab, home screen and search result.

**Related reading:**
- [PNG vs WebP for UI Design Assets](/blog/png-vs-webp-for-ui-design-assets): which format to use for icons and interface images
- [Google Discover Image Requirements](/blog/google-discover-image-requirements-1200px-guide): the other image Google needs from you
- [Open Graph Images for Instagram Caption Links](/blog/instagram-caption-links-og-image-guide-2026): the share image your site shows on social apps
