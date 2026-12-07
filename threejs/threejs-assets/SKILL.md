---
name: threejs-assets
description: Use when a three.js scene needs a ready-made model (props, street furniture, interiors, roads, vehicles, nature) and a free web-optimized GLB from threejsassets.com would do.
---

# three.js assets

threejsassets.com offers 1,392 free GLBs baked for the web (typically 1k to 15k triangles, 8 to 60 KB each) and paid packs. The free tier is the scope here.

Licence (Free Commercial License v1, https://threejsassets.com/license): use, modify and embed the models in personal, client and commercial work, with no attribution. Ship them inside the end product; offering the GLB files themselves as downloads, packs, templates or datasets is outside the licence.

## Find

The catalog is public and needs no key:

`GET https://threejsassets.com/api/v1/catalog/assets?q=<text>&category=<slug>&limit=100&offset=0`

Rows carry `slug`, `name`, `tier`, `category`, `triangles`, `file_size_bytes`, `poster_url`, `url`. Keep rows with `tier == "free"`, and follow `pagination.has_more` for more. Shortlist as name, slug, triangles, link.

## Download

Downloads need the user's free account. Ask the user to create an API key (`tja_live_...`, scope `downloads:read`) and export it as `TJA_API_KEY`; keep it out of files and the repo.

`curl -L --fail -H "Authorization: Bearer $TJA_API_KEY" -o <slug>.glb https://threejsassets.com/api/v1/assets/<slug>/download`

Fetch one model at a time (downloads have a tighter rate limit; on 429, wait and retry). `preview_url` in authenticated listings is a preview, not the licensed file.

With the MCP connector instead: the user adds `https://mcp.threejsassets.com/connect` as a custom connector, approves it in the browser, and ticks "Create download links". The assistant then gets a short-lived direct link per GLB (`get_asset_download_link`) and can also preview models in 3D.

## Use

Load with `GLTFLoader`. After loading, measure with `new THREE.Box3().setFromObject(model)` and scale to the scene's units. Keep the downloaded files in the project's assets folder under their slug names.

Before finishing: every model is `tier == "free"`, the key is in the environment only, and each file is loaded from the project's own assets.
