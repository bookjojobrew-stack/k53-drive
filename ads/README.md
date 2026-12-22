# Billboards in K53 Drive

Every billboard shows an "Advertise here" design until a brand is listed in `ads.json`.

To add a brand:

1. Save its picture in this folder. Use a 2:1 shape (1024 x 512 works well), as PNG, JPG or WebP, under 200 KB.
2. Add it to `ads.json`:

```json
[
  { "img": "brand-name.png" },
  { "img": "another-brand.png", "maps": ["sandton", "durban"] }
]
```

`maps` is optional. Leave it out to show the brand on every map. The map names are
sandton, midrand, soweto, pretoria, polokwane, durban and capetown.

As soon as one brand is listed for a map, its boards show brands only. List several and the boards are shared between them.
Only use pictures the brand has given you permission to show.
