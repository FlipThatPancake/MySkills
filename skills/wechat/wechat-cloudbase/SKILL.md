---
name: wechat-cloudbase
description: "Use when adding or changing WeChat Cloud Development (云开发 / CloudBase): wx.cloud calls, cloud functions, the cloud database, cloud storage, or WeChat Pay."
---

# WeChat Cloud Development

Food Garden runs locally without Cloud Development for now. Before writing code that needs a cloud environment, confirm with the user that one exists and get its environment ID.

## Project decisions

- Collection permissions:
  - personal data (cart, profile): "only the creator can read and write";
  - public listings (vendors, dishes, dish photos): "everyone can read, only the creator can write";
  - orders: written only by cloud functions.
- Documents created inside a cloud function get no `_openid`; set the owner field from `cloud.getWXContext().OPENID`.
- Food Garden sells between private individuals, which may need business qualifications or a service-provider payment setup. Raise this with the user before building WeChat Pay.

## Billing

Source: https://developers.weixin.qq.com/miniprogram/dev/wxcloudservice/wxcloud/billing/Billing_Instructions.html (2026-12-04).

- Billing is by resource points (资源点): the base plan is 19.9 yuan a month for 40,000 points. Pages listing fixed quotas are out of date.
- The free environment is for unreleased apps and expires on the 15th day after release. The offer ends 2026-12-31. Tell the user both before they create an environment or release.
- An expired paid plan has its data erased from the 8th day after expiry (https://developers.weixin.qq.com/miniprogram/dev/wxcloudservice/wxcloud/billing/price.html).
