---
title: "Google Discover Image Requirements: The 1200px Rule, max-image-preview, and How to Keep Those Big Images Fast"
date: "2026-09-27T11:00:00Z"
excerpt: "To get the large-card treatment in Google Discover, your article image must be at least 1200px wide and your pages must allow large previews with max-image-preview:large. It shouldn't be your logo, and it shouldn't be a 3 MB file: a 1200px WebP at 100-200 KB meets every requirement without hurting page speed."
keyTakeaways:
  - "Discover's large cards need an image at least 1200px wide plus the max-image-preview:large robots setting (or AMP)"
  - "Don't use your site logo as the article image; Google's documentation specifically advises against it"
  - "For Article structured data, provide 16:9, 4:3 and 1:1 versions, each at least 50,000 pixels in total area"
  - "A 1200x675 WebP at quality 80 usually lands between 100 and 200 KB, big enough for Discover and light enough for Core Web Vitals"
summary: "Google Discover rewards large, compelling images, but only if you meet two technical conditions: images at least 1200px wide and a robots setting that allows large previews. Most sites that miss Discover traffic fail one of those two, or use an image so heavy it slows the page. Get both right and keep the file around 150 KB."
faq:
  - question: "What size image does Google Discover need?"
    answer: "At least 1200 pixels wide, according to Google's Discover documentation, with large previews enabled through the max-image-preview:large robots setting or through AMP. Smaller images can still appear, but as small thumbnails that get less engagement."
  - question: "How do I enable max-image-preview:large?"
    answer: "Add <meta name=\"robots\" content=\"max-image-preview:large\"> to the page head, or send it in an X-Robots-Tag HTTP header. Many SEO plugins, including Yoast and Rank Math, set it by default; check your page source to confirm."
  - question: "Does a bigger image file mean better Discover performance?"
    answer: "No. Discover cares about pixel dimensions and image quality, not file size. A 1200px-wide WebP at 100-200 KB meets the requirement, while a 3 MB original only slows your page and can hurt Core Web Vitals."
---

![A phone showing a news feed of large image cards above article headlines](/image-11.png)

**Google Discover shows your article as a large card only when the image is at least 1200 pixels wide and the page allows large previews through the `max-image-preview:large` robots setting (or uses AMP).** Miss either condition and you get a small thumbnail, or often no Discover traffic worth mentioning. Google's own documentation also says not to use your site logo as the image.

This matters more heading into Q4. Discover is a feed, not a search results page. People don't type anything, they scroll, and the image is the first thing they judge. Google has said large images in Discover lifted click-through by 5%, time on page by 3% and user satisfaction by 3% compared with small thumbnails. On a feed that can send more traffic than search to news and lifestyle publishers, those are meaningful numbers.

<div class="svg-stat-row" role="presentation" aria-label="Google Discover image requirements">
<svg viewBox="0 0 700 120" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:700px;margin:32px auto;display:block">
  <style>
    .stat-num { font: 700 30px/1 system-ui,sans-serif; fill: #db5a42; }
    .stat-lbl { font: 500 13px/1 system-ui,sans-serif; fill: #374151; }
    .stat-bar { animation: fadeUp 0.6s ease-out both; }
    .stat-bar:nth-child(2) { animation-delay: 0.15s; }
    .stat-bar:nth-child(3) { animation-delay: 0.3s; }
    @keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
  </style>
  <g class="stat-bar">
    <rect x="30" y="20" width="190" height="70" rx="12" fill="#fdf3f1"/>
    <text x="125" y="58" text-anchor="middle" class="stat-num">1200px</text>
    <text x="125" y="80" text-anchor="middle" class="stat-lbl">Minimum image width</text>
  </g>
  <g class="stat-bar">
    <rect x="255" y="20" width="190" height="70" rx="12" fill="#fdf3f1"/>
    <text x="350" y="58" text-anchor="middle" class="stat-num">+5%</text>
    <text x="350" y="80" text-anchor="middle" class="stat-lbl">CTR lift Google reported</text>
  </g>
  <g class="stat-bar">
    <rect x="480" y="20" width="190" height="70" rx="12" fill="#fdf3f1"/>
    <text x="575" y="58" text-anchor="middle" class="stat-num">~150 KB</text>
    <text x="575" y="80" text-anchor="middle" class="stat-lbl">Sensible file size target</text>
  </g>
</svg>
</div>

## Step 1: Check the Robots Setting Before You Touch Any Image

Start here, because it's the most common silent failure. If your pages don't allow large image previews, Discover won't show large cards no matter how good your images are.

Open any article, view the source and search for `max-image-preview`. You want to see:

```html
<meta name="robots" content="max-image-preview:large">
```

It can also be sent as an `X-Robots-Tag: max-image-preview:large` HTTP header. Yoast, Rank Math and most modern SEO plugins add it by default, but a custom theme, a headless setup or an old robots tag written years ago may not. If you see `max-image-preview:standard` or `none`, that is your Discover problem.

## Step 2: Make the Main Image at Least 1200px Wide

The width rule is a hard minimum, not a target to beat. A 1200px-wide image qualifies, and a 4000px one gains nothing more.

For the three aspect ratios Google asks for in Article structured data, these sizes work well:

| Ratio | Size | Where it's used |
|-------|------|-----------------|
| 16:9 | 1200x675 | Discover cards, most article layouts |
| 4:3 | 1200x900 | Some card layouts, Top Stories |
| 1:1 | 1200x1200 | Square placements |

Google's structured data guidelines ask for images of at least 50,000 pixels in total (width multiplied by height). All three sizes above are far past that. List all three in the `image` array of your Article JSON-LD and let Google choose the crop it needs, instead of letting it crop a single image badly.

## Step 3: Choose an Image That Earns the Tap

Discover's guidance is to use "compelling, high-quality images". In practice that means:

- **Not your logo.** Google names this explicitly. A logo tells the reader who wrote the article, not what it's about.
- **A real subject, readable at phone size.** The card is about 360 pixels wide on most phones. Detailed infographics and tiny text turn to mush at that size.
- **No text baked into the image.** The headline sits right under it already. Repeating it on the image wastes the space and looks like an ad.
- **Center-weighted composition.** Discover and social platforms crop differently. Keep the subject in the middle 60% of the frame so no crop cuts it off.
- **Honest.** An image that promises something the article doesn't deliver may get the click, but that kind of clickbait is what Discover's quality systems are designed to demote over time.

## Step 4: Keep the File Small, Because Big Pixels Don't Mean Big Files

This is where many publishers get it wrong. They read "large images" and upload the photographer's 5 MB original. Discover measures pixel dimensions, not bytes, and the same image is almost always your page's Largest Contentful Paint element. A heavy hero image costs you on Core Web Vitals.

<figure aria-label="Bar chart comparing file sizes of a 1200px hero image" role="img" style="margin:32px 0">
<svg viewBox="0 0 620 200" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:620px;display:block">
  <style>
    .bar-fill { animation: growWidth 1s cubic-bezier(.22,1,.36,1) both; transform-origin: left; }
    @keyframes growWidth { from { transform:scaleX(0); } to { transform:scaleX(1); } }
    .bar-label { font: 500 13px system-ui,sans-serif; fill: #374151; }
    .bar-val { font: 700 13px system-ui,sans-serif; fill: #111827; }
  </style>
  <text x="10" y="38" class="bar-label">Original</text>
  <rect x="130" y="22" width="400" height="28" rx="4" fill="#9ca3af" class="bar-fill"/>
  <text x="540" y="41" class="bar-val">~4.8 MB</text>
  <text x="10" y="98" class="bar-label">1200px JPEG</text>
  <rect x="130" y="82" width="27" height="28" rx="4" fill="#db5a42" class="bar-fill" style="opacity:.75;animation-delay:.2s"/>
  <text x="167" y="101" class="bar-val">~320 KB</text>
  <text x="10" y="158" class="bar-label">1200px WebP</text>
  <rect x="130" y="142" width="13" height="28" rx="4" fill="#db5a42" class="bar-fill" style="animation-delay:.4s"/>
  <text x="153" y="161" class="bar-val">~150 KB</text>
</svg>
<figcaption style="text-align:center;font-size:0.78rem;color:#9ca3af;margin-top:8px">
  Typical sizes for a 1200x675 hero photo. Actual results vary with image detail.
</figcaption>
</figure>

The workflow:

1. [Resize](/resize) the original to exactly 1200px wide for each ratio you need.
2. [Convert](/convert) to WebP at quality 78 to 82. For a detailed photo you'll usually land between 100 and 200 KB.
3. [Compress](/compress) any JPEG fallbacks to under 300 KB.
4. Serve the hero with `fetchpriority="high"` and never lazy-load it. It needs to appear immediately.

## Step 5: Match og:image to Your Main Image

Discover can use your Open Graph image as well as structured data, and social platforms rely on it entirely. If `og:image` points to a 600px thumbnail or your logo while the article's hero is a sharp 1200px photo, you're sending mixed signals. Point `og:image` at the 1200x675 version (1200x630 is the common social standard and also clears the width bar) so every platform gets the same large, relevant image.

## A Quick Audit You Can Run Today

Pick your ten highest-traffic articles and check:

- Does the page source include `max-image-preview:large`?
- Is the main image at least 1200px wide in the HTML, not just in your media library?
- Does the Article JSON-LD list three aspect ratios?
- Is the hero image under 250 KB?
- Is `og:image` the same image at 1200px or wider?

Most sites fail at least one of these on half their pages. Each fix is small, and they add up to the difference between a thumbnail and a large card, repeated across every story you publish.

**Related reading:**
- [Why Your LCP Is Failing and How to Fix It](/blog/why-your-lcp-is-failing-and-how-to-fix-it): the page-speed side of large hero images
- [AVIF vs WebP vs JPEG: 2026 Benchmark](/blog/avif-vs-webp-vs-jpeg-2026-benchmark): picking the format for your hero images
- [Google INP and Core Web Vitals for Images](/blog/google-inp-core-web-vitals-images-2026): how images affect responsiveness scores
