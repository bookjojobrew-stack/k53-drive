# Billboards in K53 Drive

Until a brand is listed in `ads.json`, every board says the space is available and shows the number 066 200 2161.
(The number is `ADTEL` in `index.html`.)

There are two shapes of board:

- **Wide** boards: big billboards on main roads and freeways, and smaller hoardings on ordinary streets.
- **Tall** boards: panels on lamp posts.

To add a brand:

1. Save its pictures in this folder as PNG, JPG or WebP, under 200 KB each.
   Wide pictures are 2:1 (1024 x 512 works well). Tall pictures are 2:3 (512 x 768 works well).
2. Add it to `ads.json`:

```json
[
  { "img": "brand-wide.png", "tall": "brand-tall.png" },
  { "img": "another-brand.png", "maps": ["sandton", "durban"] }
]
```

`tall` is optional. Without it the lamp post boards keep offering the space.
`maps` is optional. Leave it out to show the brand on every map. The map names are
sandton, midrand, soweto, pretoria, polokwane, durban and capetown.

As soon as one brand is listed for a map, its boards show brands only. List several and the boards are shared between them.
Only use pictures the brand has given you permission to show.
