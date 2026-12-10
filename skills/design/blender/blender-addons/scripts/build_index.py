"""Rebuild the add-on catalog in SKILL.md from the cards' headers and no-card.txt.

Usage: python3 build_index.py            (run from anywhere; finds the skill folder from this file)
Reads cards/*.md, writes the catalog between the INDEX markers in SKILL.md. Standard library only.
"""
from pathlib import Path

SKILL = Path(__file__).resolve().parent.parent
GROUPS = ['Modelling and hard surface', 'Environment and scattering', 'Sky and weather', 'Simulation and destruction', 'Lighting', 'Camera', 'Animation and rigging', 'Texturing, UV and baking', 'Asset libraries', 'Compositing and presentation', 'Interface']
START, END = "<!-- INDEX:START -->", "<!-- INDEX:END -->"


def header(path):
    lines = path.read_text(encoding="utf-8").splitlines()
    if not lines or lines[0].strip() != "---":
        raise SystemExit(f"{path.name}: missing '---' header")
    out = {}
    for line in lines[1:]:
        if line.strip() == "---":
            return out
        key, _, value = line.partition(":")
        out[key.strip()] = value.strip()
    raise SystemExit(f"{path.name}: header not closed")


def main():
    rows = {group: [] for group in GROUPS}
    for card in sorted((SKILL / "cards").glob("*.md")):
        h = header(card)
        for key in ("addon", "name", "status", "group", "jobs", "beats", "verified"):
            if not h.get(key):
                raise SystemExit(f"{card.name}: header needs '{key}'")
        name = h.get("label") or h["name"]
        rows[h["group"]].append((name, f"- {name}: {h['jobs']} [{h['status']}] → [card](cards/{card.name})"))
    for line in (SKILL / "no-card.txt").read_text(encoding="utf-8").splitlines():
        if "  | " in line and not line.startswith("#"):
            group, name, desc = [part.strip() for part in line.split("  | ", 1)[1].split("|")]
            rows[group].append((name, f"- {name}: {desc} [no card]"))
    table = ["`use`, `partial`: open the card before scripting the job yourself. `avoid`: tell the user and use the "
             "alternative in the card. `on-demand`: not installed; suggest it to the user, who installs it for the task. "
             "`no card`: can be turned on; no instructions."]
    for group in GROUPS:
        table += ["", f"**{group}**", "", *(row for _, row in sorted(rows[group], key=lambda r: r[0].lower()))]
    text = (SKILL / "SKILL.md").read_text(encoding="utf-8")
    head, _, rest = text.partition(START)
    _, _, tail = rest.partition(END)
    if not rest:
        raise SystemExit("SKILL.md has no INDEX markers")
    (SKILL / "SKILL.md").write_text(head + START + "\n" + "\n".join(table) + "\n" + END + tail, encoding="utf-8")
    print(f"indexed {sum(len(v) for v in rows.values())} add-ons")


if __name__ == "__main__":
    main()
