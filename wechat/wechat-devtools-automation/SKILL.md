---
name: wechat-devtools-automation
description: "Use when a session on the user's Mac should drive WeChat DevTools itself: open or compile the project, read console or network logs, take simulator screenshots, tap through pages, preview, upload, or operate cloud resources."
---

# Driving WeChat DevTools from an agent

This works only on the user's Mac, outside a sandbox, with DevTools running. A cloud session cannot reach DevTools; hand the step to the user instead.

## Use the skill DevTools ships

DevTools includes an official agent skill, `wechatide-skill`, written in Chinese by the WeChat team:

```
/Applications/wechatwebdevtools.app/Contents/Resources/app.asar.unpacked/wechatide-skill/
```

Read its `SKILL.md` and follow it; it is the authority on the `wechatide` command, tool names, tokens and confirmation tasks. Use `ClaudeCode` or `Codex` as its client name and keep it the same for the whole session.

- Leave it in place rather than copying it into this repo, because it updates with DevTools (0.3.9 with Stable 2.02.2608040, 2026-12-03).
- The online page https://developers.weixin.qq.com/miniprogram/dev/devtools/Skills.html shows older commands (`-t`, `check_devtools_status`); where they differ, follow the installed skill (2026-12-04, 0.3.9).
- To have it load on its own, the user can link it once: `ln -s "<path above>" ~/.claude/skills/wechatide-skill`. Ask before doing this, because it changes the user's setup.

## Local facts

- `wechatide` was not on PATH on this Mac (2026-12-04); run `/Applications/wechatwebdevtools.app/Contents/MacOS/wechatide`.
- `wechatide mcp` needs its own MCP token from Settings → Security (设置 → 安全), separate from the CLI token (see the Skills page above).
- The user enabled DevTools → Settings → Security (设置 → 安全设置): Service Port (服务端口), Allow getting ticket, Trust. If CLI calls fail to connect, ask the user to check these first.
- If `wechatide` is unavailable: the DevTools MCP automation on port 9420 worked for runtime calls such as `page_stack` (2026-08), but its screenshots timed out. A `weapp_dev` connector fixed to `ws://localhost:29343` never connected; do not retry it.
