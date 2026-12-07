# ambientCG

Use for CC0 PBR surfaces, HDRIs, and a smaller set of models, decals and terrains. No account, key or add-on. About 2,900 assets in December 2026: 2,000+ materials, about 440 HDRIs, plus `3DModel`, `Terrain`, `Decal`, `Atlas`, `Substance` (.sbsar) and `Brush`. CC0, no credit needed.

- Search the JSON API: `https://ambientcg.com/api/v2/full_json?q=<words>&type=Material&sort=Popular&limit=<1-250>&include=downloadData`. The parameters match ambientcg.com/list. `type` takes a comma list; `id=` reads one asset.
- Download link per resolution: `https://ambientcg.com/get?file=<ID>_<1K|2K|4K|8K>-<JPG|PNG>.zip`. HDRIs reach 16K. Take the link from the API's `downloadData` instead of building it.
- A material zip holds one image per map. Wire `NormalGL` into the Normal Map node (`NormalDX` is the other convention), and set every map but `Color` to Non-Color.
- `ambientcg.com` is blocked from the cloud. Read the API with Firecrawl; download the zip on the Mac.
