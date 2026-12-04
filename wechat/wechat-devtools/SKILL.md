---
name: wechat-devtools
description: "Use when the user is compiling, previewing, uploading or debugging in WeChat DevTools, when editing project.config.json or project.private.config.json, or when something works in the simulator but not on a phone."
---

# WeChat DevTools

The user runs WeChat DevTools (微信开发者工具) on their Mac.

## What a session can verify

- If the session has no DevTools (any cloud session), it can edit files but cannot compile or run them. List what the user should check in DevTools and on a phone, instead of reporting it as working.
- If the session runs on the user's Mac, use the `wechat-devtools-automation` skill to drive DevTools.

## Guiding the user

Name each DevTools control in English with the Chinese in brackets the first time, because their DevTools may show either: Compile (编译), Clear cache (清缓存), Preview (预览), Real-device debugging (真机调试), Upload (上传), Details (详情).

## Config files

- `libVersion` values `latest`, `trial` and `widelyUsed` work only in `project.config.json`, not in `project.private.config.json`.
- Keep `setting.es6` and `setting.enhance` equal: both on or both off.
- `packOptions.ignore` in this repo excludes `skills`, `.claude`, `.agents`, `scripts` and the root Markdown files from the upload. Add any new non-app folder there.
- DevTools reads `packOptions` and `watchOptions` changes only after the project is reopened.
