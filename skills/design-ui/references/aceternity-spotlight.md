# Aceternity spotlight animation

The installed `spotlight` file uses an `animate-spotlight` class that nothing defines, so the glow stays invisible. Add this to the global CSS for Tailwind v4 (v3: the same values under `theme.extend` in the config):

```css
@theme inline { --animate-spotlight: spotlight 2s ease 0.75s 1 forwards; }
@keyframes spotlight {
  0% { opacity: 0; transform: translate(-72%, -62%) scale(0.5); }
  100% { opacity: 1; transform: translate(-50%, -40%) scale(1); }
}
```
