---
name: fonts
description: "Use when choosing typefaces or font pairings for a page, brand or design direction, or when the user names Fontshare or Fontjoy."
---

# Fonts

Pick fonts with a reason, so the page has its own voice instead of the default sans every generated page shares. Propose 2-3 directions (each a heading + body pair with a one-line mood), then build the one the user picks.

## Find: Fontshare

Free families from Indian Type Foundry (https://www.fontshare.com), filterable by category, weight, width, contrast and personality (Modern, Elegant, Dramatic, Futuristic, Friendly...). Distinctive picks: Clash Display, Cabinet Grotesk, Satoshi, General Sans, Switzer, Zodiak, Sentient, Boska, Gambetta, Erode, Melodrama, Chillax, Supreme, Panchang. Most are variable fonts.

- Browse by personality that matches the brief; the site renders editable sample text.
- Use: `<link href="https://api.fontshare.com/v2/css?f[]=satoshi@400,700&display=swap" rel="stylesheet">` (family slug, weights), or download the zip and self-host `@font-face` for production.
- Terms: free for personal and commercial use, self-hosting allowed. Modifying the files, redistributing them, or serving them through third-party SaaS editors is outside the license; a few families are SIL OFL instead, check the family page.

## Pair: Fontjoy

https://fontjoy.com generates heading + body pairs by contrast (Generate, lock one font, regenerate the rest). Its font list is limited to older Google Fonts, so use it for pairing logic, not as the source of faces.

Pairing logic, applied to any fonts: contrast in one dimension (serif display + clean sans body, or wide display + neutral grotesk), shared proportions (x-height, width) so the two sit together, one family often carries both roles via weight.

## Use as inspiration

Take the direction (personality, contrast, scale) and make the pairing your own for the brief. Show the pair with real headline and paragraph text from the page before committing.

Check before finishing: fonts load on the page (network request 200 or local file), a fallback stack is set, and weights used match weights loaded.
