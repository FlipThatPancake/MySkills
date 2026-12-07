"""Rebuild the add-on table in SKILL.md from the cards' headers.

Usage: python3 build_index.py            (run from anywhere; finds the skill folder from this file)
Reads cards/*.md, writes the table between the INDEX markers in SKILL.md. Standard library only.
"""
from pathlib import Path

SKILL = Path(__file__).resolve().parent.parent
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
    rows = {"use": [], "partial": [], "avoid": [], "on-demand": []}
    for card in sorted((SKILL / "cards").glob("*.md")):
        h = header(card)
        for key in ("addon", "name", "status", "jobs", "beats", "verified"):
            if not h.get(key):
                raise SystemExit(f"{card.name}: header needs '{key}'")
        rows.setdefault(h["status"], []).append(
            f"| {h['jobs']} | {h['name']} | [{card.stem}](cards/{card.name}) |")
    table = ["**Use or partly use** (open the card before scripting the job yourself):", "",
             "| Job | Add-on | Card |", "|---|---|---|", *rows["use"], *rows["partial"], "",
             "**Do not drive** (tell the user and use the alternative in the card):", "",
             "| Job | Add-on | Card |", "|---|---|---|", *rows["avoid"], "",
             "**On demand** (not installed; suggest it to the user, who installs it for the task):", "",
             "| Job | Add-on | Card |", "|---|---|---|", *rows["on-demand"]]
    text = (SKILL / "SKILL.md").read_text(encoding="utf-8")
    head, _, rest = text.partition(START)
    _, _, tail = rest.partition(END)
    if not rest:
        raise SystemExit("SKILL.md has no INDEX markers")
    (SKILL / "SKILL.md").write_text(head + START + "\n" + "\n".join(table) + "\n" + END + tail, encoding="utf-8")
    print(f"indexed {sum(len(v) for v in rows.values())} cards")


if __name__ == "__main__":
    main()
