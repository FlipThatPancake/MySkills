---
name: blender-assets
description: Use when a Blender scene needs a ready-made model, material, HDRI, lighting setup or preset from an online library, a local library or an asset add-on, or a generated (image-to-3D) prop.
---

# Blender assets

Reuse an asset when it fits with little rework; build it when exact sizes or joints matter; generate distinctive, irregular forms.
Before acquiring one: check license, attribution and cost. Shortlist as name, use, link or ID.

| Need | Open |
| --- | --- |
| CC0 models, scanned surfaces, HDRIs | [Poly Haven](references/poly-haven.md) |
| CC0 scanned surfaces, HDRIs, decals, terrains | [ambientCG](references/ambientcg.md) |
| CC0 scanned surfaces, leaves, cutouts, surface imperfections | [CGBookcase](references/cgbookcase.md) |
| Specific, stylized or sci-fi models, materials, scenes | [BlenderKit](references/blenderkit.md) |
| Retail furniture, fixtures, household props | [ABO Connect](references/abo-connect.md) |
| Photoreal archviz surfaces, props, HDRIs | [Poliigon](references/poliigon.md) |
| Procedural materials, Geometry Nodes props, shader modules | [Sanctus Library](references/sanctus-library.md) |
| Quick procedural materials | [Realtime Materials Free](references/realtime-materials.md) |
| Backdrops, studio light scenes, gobos, saved actions | [Local libraries](references/local-libraries.md) |
| Backdrops, post-processing groups, decals in other add-ons | [Add-on bundles](references/addon-bundles.md) |
| Image-to-3D, or checking a generated prop | [Generated props](references/generated-props.md) |
| Paid generation with Tripo | [Tripo](references/tripo.md) |

Look inside a blend file without importing: `with bpy.data.libraries.load(path, assets_only=True) as (src, dst):` then read `src.objects`, `src.materials`, `src.node_groups` or `src.actions`. Drop `assets_only` for add-on bundles; their datablocks are often unmarked.
