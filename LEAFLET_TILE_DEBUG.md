# Leaflet tile debug — summary

## What was done (systematic steps 1–9)

1. **TileLayer config** — Logged in console as `TILE_LAYER_CONFIG`. URL is `https`, template `{z}/{x}/{y}`, no subdomains for Stadia, min/max zoom set.
2. **Container/CSS** — `.leaflet-container` has `filter: none !important` and `backdrop-filter: none !important` so parent filters don’t break tiles. Optional test: in `src/styles/map.css` uncomment the line that forces `transform: none` on panes (may break pan/zoom).
3. **GPU/tiles** — `.leaflet-tile` has `image-rendering: auto`, `transform: translateZ(0)`, `will-change: auto` to avoid compositing glitches.
4. **Re-render** — "Map mounted" and config log once; no changing `key` on `MapContainer`; center/zoom are stable.
5. **Tile events** — `tileerror`, `tileload`, `loading`, `load` are logged. If a missing tile never fires `tileerror`, the issue is likely CSS/GPU or an overlay; if it fires `tileerror`, it’s network/URL.
6. **Z-index/overlay** — In `src/styles/map.css` you can uncomment `* { outline: 1px solid red !important; }` to see if something is covering the map.
7. **Minimal baseline** — Open `/minimal-map`. Only MapContainer + TileLayer, 100vh, no HUD/CSS. If tiles are fine there, the problem is in the main layout/UI.
8. **Retina** — `detectRetina={false}` is set on `TileLayer` to rule out `{r}`/retina URL issues. Re-enable if you use a provider that needs it.
9. **Root cause** — Not determinable without running and checking console + behaviour. The changes above are the usual fixes for “some tiles blank, no 429/403”.

## If tiles are still blank

- Confirm in console: "Map mounted" once; then "loading" / "loaded" and either "tile load" (coords) or "tile error".
- Try `/minimal-map`. If it works, the cause is in the main page layout or overlays.
- Uncomment the red-outline rule in `map.css` and look for a full-size element over the map.
- If you use Carto with `{r}` in the URL, try removing `{r}` and/or set `detectRetina={false}` (already set for Stadia).

## Files changed

- `src/pages/MapPage.tsx` — `TILE_LAYER_CONFIG`, `MapTileDebug`, tile event hooks, `detectRetina={false}`.
- `src/styles/map.css` — Filter/backdrop-filter on `.leaflet-container`, `.leaflet-tile` compositing, optional transform/outline comments.
- `src/pages/MinimalMapPage.tsx` — New minimal map for step 7.
- `src/App.tsx` — Route `/minimal-map` for minimal map.
