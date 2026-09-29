---
title: "Fall Foliage Photos: The Right Format, the Right Compression, and Why Yours Look Washed Out Online"
date: "2026-09-29T10:00:00Z"
excerpt: "Peak fall color runs late September through October across most of the northern US. Your foliage photos look great on your phone and dull once you post them. The usual culprits are color profile, over-compression, and posting at the wrong size. Here's how to keep the reds red."
keyTakeaways:
  - "Shoot in the color profile your phone defaults to, but export and share in sRGB so colors survive the trip online"
  - "Heavy compression crushes the subtle gradients in autumn leaves into muddy blocks"
  - "WebP at quality 82 keeps foliage detail at roughly a tenth of the file size of the original"
  - "Overcast light saturates fall color better than harsh midday sun"
  - "Post at about 2000 px on the long edge; bigger just gets recompressed by the platform anyway"
summary: "Fall color is the one subject where compression and color-profile mistakes show up worst, because autumn leaves are all subtle gradients and saturated reds. Get the format and size right and your photos online look like what you saw. Get them wrong and everything turns muddy orange."
faq:
  - question: "Why do my fall foliage photos look washed out after posting?"
    answer: "Usually one of three things: the photo was in a wide color space like Display P3 and the platform stripped it, it was compressed too hard so the color gradients turned blocky, or it was resized down and re-sharpened badly. Exporting in sRGB and controlling your own compression before posting fixes most of it."
  - question: "What is the best format for sharing autumn photos online?"
    answer: "WebP at quality 80 to 85. It preserves the fine gradients in leaves far better than a heavily compressed JPEG at the same file size, and it's about 90% smaller than the original. Keep your full-resolution original as a JPEG or your phone's native format for archiving."
  - question: "What time of day is best for fall color photos?"
    answer: "Overcast days and the hour after sunrise or before sunset. Soft, even light saturates reds and yellows, while harsh midday sun washes them out and blows the highlights on bright leaves. A gray day is a foliage photographer's friend."
---

![A path through trees with red and orange autumn leaves](/image-9.png)

**Fall color peaks from late September through October across most of the northern United States, and it is the one subject where getting the file wrong shows up worst.** Autumn leaves are nothing but subtle gradients and saturated reds — exactly the two things that heavy compression and the wrong color profile destroy first. Your photo looks vivid on the phone that took it, then turns into a muddy orange smear the moment you post it. The camera isn't the problem. The export is.

Here's what actually goes wrong between your camera roll and the internet, and how to keep the color you saw.

<div class="svg-stat-row" role="presentation" aria-label="Fall photo settings at a glance">
<svg viewBox="0 0 700 120" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:700px;margin:32px auto;display:block">
  <style>
    .fs-num { font: 700 28px/1 system-ui,sans-serif; fill: #db5a42; }
    .fs-lbl { font: 500 13px/1 system-ui,sans-serif; fill: #374151; }
    .fs-box { animation: fsUp 0.6s ease-out both; }
    .fs-box:nth-child(2){animation-delay:.15s} .fs-box:nth-child(3){animation-delay:.3s}
    @keyframes fsUp { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
  </style>
  <g class="fs-box"><rect x="30" y="20" width="190" height="70" rx="12" fill="#fdf3f1"/>
    <text x="125" y="58" text-anchor="middle" class="fs-num">sRGB</text>
    <text x="125" y="80" text-anchor="middle" class="fs-lbl">Export color profile</text></g>
  <g class="fs-box"><rect x="255" y="20" width="190" height="70" rx="12" fill="#fdf3f1"/>
    <text x="350" y="58" text-anchor="middle" class="fs-num">Q 82</text>
    <text x="350" y="80" text-anchor="middle" class="fs-lbl">WebP quality</text></g>
  <g class="fs-box"><rect x="480" y="20" width="190" height="70" rx="12" fill="#fdf3f1"/>
    <text x="575" y="58" text-anchor="middle" class="fs-num">2000 px</text>
    <text x="575" y="80" text-anchor="middle" class="fs-lbl">Long edge for posting</text></g>
</svg>
</div>

## Color Profile Is Why the Reds Go Dull

The single most common reason foliage looks flat online is a color-space mismatch. Modern phones capture in a wide profile like Display P3, which holds more saturated colors than the older sRGB standard. Your phone's screen shows P3, so the photo looks rich. But most of the web still assumes sRGB, and when a site or app doesn't handle the profile, it strips it — and those extra-saturated reds and oranges get clamped down to duller versions.

The fix isn't to stop shooting in P3. It's to **export or [convert](/convert) to sRGB before you post.** That bakes the colors into the profile the web actually uses, so what you see is what everyone else sees. A P3 photo posted raw is a gamble on whether the platform handles it; an sRGB copy is a sure thing.

## Compression Turns Gradients Into Mud

The second killer is over-compression. A blue sky compresses beautifully because it's one smooth area. A tree in full color is the opposite: thousands of tiny transitions between a red leaf, an orange one, and the shadow behind them. Compression works by simplifying detail, and when it's too aggressive it collapses those transitions into blocky patches. That's the muddy look.

This is where format matters. At the same file size, **WebP holds fine gradients noticeably better than JPEG**, because it uses a smarter compression method. For fall photos specifically:

- [Convert](/convert) your share copies to **WebP at quality 82.** That keeps the leaf detail while cutting a 5 MB phone photo to roughly 400 to 500 KB.
- If you must use JPEG for a platform that won't take WebP, don't go below quality 85 for foliage. Below that, the blocking shows up in exactly the areas you care about.
- Never re-compress an already-compressed file. Export once from the original.

## Post at the Right Size, Not the Biggest

Uploading a 48-megapixel, 12 MB original doesn't get you a better-looking post. The platform recompresses everything on upload, and it's less careful about it than you would be. Feed it a huge file and it does the compressing — badly.

Instead, [resize](/resize) to about 2000 px on the long edge and compress it yourself to a clean WebP or JPEG first. You control the quality, the platform has less work to do, and the result is sharper than if you'd let it chew through the full-resolution monster. Keep the original at full size in your archive; post the sized-down copy.

## Shoot for Color, Not Just Sharpness

The file settings only matter if the photo has color to preserve. Two things help more than any gear:

- **Prefer overcast light.** A gray, even sky saturates reds and yellows and keeps detail in the brightest leaves. Harsh midday sun washes color out and blows highlights on the shiny surfaces of fresh leaves. If you can only shoot in sun, go at the hour after sunrise or before sunset.
- **Get something dark behind the color.** A red maple against a pale gray sky reads as washed out; the same maple against a dark treeline or a shadowed hillside pops. Contrast is what makes the color look saturated even before you touch a setting.

## The Workflow, Start to Finish

1. Shoot on an overcast morning or late afternoon, framing bright color against a darker background.
2. Keep the full-resolution original untouched in your archive.
3. [Convert](/convert) a copy to sRGB so the color survives the web.
4. [Resize](/resize) that copy to about 2000 px on the long edge.
5. Compress to WebP at quality 82, or JPEG at 85 if the platform demands it.
6. Post the sized, sRGB copy — not the original.

Do that and your foliage online finally matches the tree you stood under. Skip it and you'll keep wondering why the internet turned your best autumn photo into a brown blob.

**Related reading:**
- [AVIF vs WebP vs JPEG: 2026 Benchmark](/blog/avif-vs-webp-vs-jpeg-2026-benchmark): the format comparison behind the compression advice
- [Fall Wedding Season 2026: Photographer Delivery](/blog/fall-wedding-season-2026-photographer-delivery-guide): handling large seasonal photo sets
- [WebP and AVIF: The Complete Guide for US Websites](/blog/webp-avif-complete-guide-us-websites-2026): where these formats work and where they don't
