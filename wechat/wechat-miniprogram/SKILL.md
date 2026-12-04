---
name: wechat-miniprogram
description: "Use when writing, reviewing or debugging WeChat Mini Program code: pages, app.json, WXML, WXSS, custom components or wx.* API calls."
---

# WeChat Mini Program code

## Project decisions

- Plain JavaScript, compiled by WeChat DevTools with no build step. If TypeScript is added later, use `miniprogram-api-typings` and DevTools' `useCompilerPlugins: ["typescript"]`.
- `app.json` uses `"componentFramework": "glass-easel"` and `"lazyCodeLoading": "requiredComponents"`.
- Add an npm package only when a feature needs one; DevTools must then run "Build npm".
- Local storage keys start with `fg_` (the cart is `fg_cart`).
- Keep `app.json` `pages[]` and the page folders in step: every registered page exists, and every page folder is registered.

## Rules older examples get wrong

- `wx.getUserProfile` and `wx.getUserInfo` no longer return a real nickname or avatar. Use `<button open-type="chooseAvatar">` and `<input type="nickname">`.
- `getPhoneNumber` is billed per successful call. Ask the user before adding it.
- Location APIs (`wx.getLocation`, `wx.chooseLocation` and similar) must be listed in `app.json` `requiredPrivateInfos`.
- Every API that collects personal data must be covered by the privacy policy in the admin console, or it fails at runtime.
