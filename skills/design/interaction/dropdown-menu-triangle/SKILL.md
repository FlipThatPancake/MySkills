---
name: dropdown-menu-triangle
description: Use when building a dropdown, context menu or nested menu whose submenu opens on hover, or when a submenu closes or switches while the cursor moves diagonally toward it.
---

# Dropdown menu triangle

Goal: moving the cursor diagonally from a submenu trigger ("Move to") to its submenu never closes or switches it, even when the path crosses sibling items ("Share"). Check it by dragging across a sibling.

Use a **safe triangle**, the technique from Amazon's mega menu. The apex is the pointer's latest position over the trigger. The base is the submenu's near edge, from its top corner to its bottom corner. While the pointer is inside, keep the submenu open and ignore hover on siblings. Outside it, switch or close at once.

```js
const sign = (p, a, b) => (p.x - b.x) * (a.y - b.y) - (a.x - b.x) * (p.y - b.y);
const inTriangle = (p, a, b, c) => {
  const d = [sign(p, a, b), sign(p, b, c), sign(p, c, a)];
  return !(d.some(x => x < 0) && d.some(x => x > 0));
};
// side = where the submenu actually opened, after any viewport flip
const triangle = (apex, sub, side) => {
  const x = side === 'right' ? sub.left : sub.right;
  return [apex, { x, y: sub.top }, { x, y: sub.bottom }];
};
```

- Use the post-flip side. A triangle drawn on the requested side sits on the wrong edge once the menu flips. Submenus that open above or below use the top or bottom edge.
- Update the apex on every pointermove over the trigger. Clear the triangle when the pointer enters the submenu, the submenu closes, or the pointer stalls inside without arriving (Radix gives up after 300 ms). A stale triangle blocks real hovers.
- Count any gap between trigger and submenu as inside, so crossing it doesn't close the menu.
- Add an open delay of about 100 ms on top (Radix and Base UI both use 100). A delay alone either flickers or feels slow.
- Mouse and pen only. Touch has no hover, so a tap opens the submenu.
- If the project has Radix (submenu pointer-grace area) or Floating UI (`safePolygon()` with `useHover`), use it. Both already do this.
- Keep hover logic separate from the keyboard. It must not steal focus or block ArrowRight and ArrowLeft opening and closing the submenu.
