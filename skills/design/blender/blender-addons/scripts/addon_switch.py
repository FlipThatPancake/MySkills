"""Turn Blender add-ons and extensions on or off. Run in Blender (Python).

    exec(open(PATH).read())      # defines the functions below
    status()                     # enabled add-ons, and what is parked
    off("hard ops", "uvpack")    # turn off; remembers them in the parked list
    on("hard ops")               # turn on and check it registered
    on_parked()                  # turn back on everything off() parked

A name matches a module name, its last part, or the display name, case-insensitive,
by exact match first and then by substring. Each call returns a dict you can print.
"""
import bpy, addon_utils, json, os

PARK = os.path.join(bpy.utils.user_resource('CONFIG'), "parked_addons.json")
KEEP = {"blender_mcp", "bl_pkg", "bl_ext.astra_local.talkback"}  # the agent's own links


def _mods():
    return {m.__name__: m for m in addon_utils.modules()}


def _enabled():
    return set(bpy.context.preferences.addons.keys())


def _norm(text):
    return "".join(c for c in str(text).lower() if c.isalnum())


def _find(q, mods):
    q = _norm(q)
    def keys(n, m):
        return (_norm(n), _norm(n.rsplit(".", 1)[-1]), _norm(m.bl_info.get("name", "")))
    for test in (lambda k: q in k, lambda k: any(q in part for part in k)):
        hits = [n for n, m in mods.items() if test(keys(n, m))]
        if hits:
            return hits
    return []


def _parked():
    try:
        return json.load(open(PARK))
    except Exception:
        return []


def _save(parked):
    json.dump(sorted(set(parked)), open(PARK, "w"))


def _resolve(names):
    mods, out, bad = _mods(), [], {}
    for q in names:
        hits = _find(q, mods)
        if len(hits) == 1:
            out.append(hits[0])
        else:
            bad[q] = hits[:6] or "no match"   # none or several: ask which one
    return out, bad


def status():
    mods = _mods()
    return {"enabled": sorted((n, str(mods[n].bl_info.get("name", "")) if n in mods else "")
                              for n in _enabled()),
            "parked": _parked()}


def off(*names):
    mods, bad = _resolve(names)
    done, skipped = [], {}
    for n in mods:
        if n in KEEP:
            skipped[n] = "agent link"
        elif n in _enabled():
            addon_utils.disable(n, default_set=True)
            if n in _enabled():
                skipped[n] = "still enabled"
            else:
                done.append(n)
        else:
            skipped[n] = "already off"
    _save(_parked() + done)
    return {"off": done, "skipped": skipped, "unmatched": bad}


def on(*names):
    mods, bad = _resolve(names)
    done, failed = [], {}
    for n in mods:
        if n not in _enabled():
            try:
                addon_utils.enable(n, default_set=True, persistent=True)
            except Exception as e:
                failed[n] = repr(e)
                continue
        if n in _enabled():
            done.append(n)
        else:
            failed.setdefault(n, "did not register")
    _save([p for p in _parked() if p not in done])
    return {"on": done, "failed": failed, "unmatched": bad}


def on_parked():
    return on(*_parked())
