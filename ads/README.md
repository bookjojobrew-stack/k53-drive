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
  { "id": "brand", "img": "brand-wide.png", "tall": "brand-tall.png" },
  { "id": "another-brand", "img": "another-brand.png", "maps": ["sandton", "durban"] }
]
```

`id` is the short name used in the report: small letters, numbers and dashes.
`tall` is optional. Without it the lamp post boards keep offering the space.
`maps` is optional. Leave it out to show the brand on every map. The map names are
sandton, midrand, soweto, pretoria, polokwane, durban, capetown, gqeberha, bloemfontein,
mbombela, rustenburg and kimberley.

As soon as one brand is listed for a map, its boards show brands only. List several and the boards are shared between them.
3. Add the brand to the `k53_ads` table in Supabase, with the same `id`, so the report can name it and track what it booked:

```sql
insert into public.k53_ads (ad, brand, views_booked) values ('brand', 'Brand Name', 50000);
```

`views_booked` is the number of views promised each month. Views for an `id` that is not in the table are still
counted, but the report shows them as "Not on the brand list".

The report is `report.html`. It opens only for accounts listed in the `k53_owners` table.

Only use pictures the brand has given you permission to show.
