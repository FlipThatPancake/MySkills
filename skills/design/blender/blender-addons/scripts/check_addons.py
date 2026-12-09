"""Run inside Blender (for example through the Blender MCP). Read-only.

Set CARDS to the cards folder path before running. Prints, for each card, whether its add-on is enabled and whether the
installed version differs from the version the card was verified with; then lists enabled add-ons that Blender did not load, and enabled add-ons that have
neither a card nor a line in no-card.txt (new add-ons worth testing).
"""
import os, sys, bpy, addon_utils

CARDS = globals().get("CARDS") or os.path.join(os.path.dirname(__file__), "..", "cards")


def installed_version(module):
    mod = sys.modules.get(module) or next((m for m in addon_utils.modules() if m.__name__ == module), None)
    folder = os.path.dirname(getattr(mod, "__file__", "") or "")
    manifest = os.path.join(folder, "blender_manifest.toml")
    if os.path.exists(manifest):
        import tomllib
        with open(manifest, "rb") as fh:
            return str(tomllib.load(fh).get("version", ""))
    return ".".join(map(str, (getattr(mod, "bl_info", {}) or {}).get("version", ())))


enabled = set(bpy.context.preferences.addons.keys())
covered = set()
skip_file = os.path.join(CARDS, "..", "no-card.txt")
if os.path.exists(skip_file):
    with open(skip_file, encoding="utf-8") as fh:
        for line in fh:
            if line.strip() and not line.startswith("#"):
                covered.add(line.split("  ")[0].strip())
for name in sorted(os.listdir(CARDS)):
    if not name.endswith(".md"):
        continue
    head = {}
    with open(os.path.join(CARDS, name), encoding="utf-8") as fh:
        lines = fh.read().splitlines()
    for line in lines[1:]:
        if line.strip() == "---":
            break
        k, _, v = line.partition(":")
        head[k.strip()] = v.strip()
    module = head.get("addon", "")
    covered.add(module)
    if module not in enabled:
        print(f"{name}: add-on is off; turn it on with blender-addon-switch to use this card")
        continue
    ver = installed_version(module)
    tested = head.get("verified", "").rsplit("add-on", 1)[-1].strip()
    note = "" if ver == tested else f"  VERSION CHANGED: card {tested}, installed {ver}: test once in a scratch scene"
    print(f"{name}: ready ({head.get('status')}){note}")
not_loaded = sorted(m for m in enabled if m not in sys.modules)
print("enabled but not loaded (Blender skipped them, often a version limit; their commands do not exist):",
      ", ".join(not_loaded) if not_loaded else "none")
missing = sorted(m for m in enabled - covered)
print("enabled add-ons with no card:", ", ".join(missing) if missing else "none")
