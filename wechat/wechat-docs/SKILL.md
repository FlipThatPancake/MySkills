---
name: wechat-docs
description: "Use when a WeChat Mini Program, DevTools or Cloud Development question needs the official docs, or after learning a non-obvious WeChat finding worth keeping."
---

# Looking up and keeping WeChat knowledge

## Fetching the docs

- Most `developers.weixin.qq.com` doc pages have a Markdown copy: replace `.html` with `.md` and fetch with `curl --compressed`.
  For a folder URL, add `README.md` or `index.md` (tested 2026-12-04).
- Base library changes: `https://developers.weixin.qq.com/miniprogram/dev/framework/release/README.md`.
- DevTools release notes and downloads (`https://developers.weixin.qq.com/miniprogram/dev/devtools/log.html`) are drawn by script, so open them in a browser; `devtools/uplog` is an old archive.
- Skip Firecrawl and the Chrome extension for this domain; both were refused in 2026-07, and Firecrawl spends paid credits on each try.
- Do not state a minimum base-library version for Skyline; the docs contradict each other. Test on a phone.
- Newer than most training data: AI dev mode (`/miniprogram/dev/ai/guide.html`, `/miniprogram/dev/ai/changelog.html`) and DevTools' `wechatide` agent tools (`wechat-devtools-automation` skill).

## Keeping what was learned

When a session learns something non-obvious about WeChat (an undocumented limit, an error and its fix, a DevTools quirk), add it to the `wechat-*` skill it belongs to, following the `writing-skills` skill. Give the source URL, the date, and the version where it matters.
