/*
# Seed sample shipments for the tracking demo

1. Tables modified
- `shipments`: inserts three example shipments with realistic routes,
  statuses, and progress values so the tracking page works out of the box.

2. Security
- No changes. RLS and policies from the previous migration remain in place.

3. Notes
- Idempotent: rows are only inserted when their tracking id does not exist.
- Sample tracking ids: TLX-2024-88412, TLX-2024-90251, TLX-2024-77310
*/

INSERT INTO shipments (tracking_id, status, origin, destination, current_location, dispatch_date, estimated_delivery, progress, service)
SELECT * FROM (VALUES
  ('TLX-2024-88412', 'In Transit', 'Shanghai, China', 'Rotterdam, Netherlands', 'Suez Canal, Egypt', '2026-11-24'::date, '2026-12-06'::date, 65, 'Sea Freight'),
  ('TLX-2024-90251', 'Out for Delivery', 'Chicago, IL, USA', 'Austin, TX, USA', 'Dallas, TX, USA', '2026-11-29'::date, '2026-12-01'::date, 90, 'Express Delivery'),
  ('TLX-2024-77310', 'Customs Clearance', 'Frankfurt, Germany', 'Dubai, UAE', 'Dubai Customs, UAE', '2026-11-28'::date, '2026-12-03'::date, 55, 'Air Freight')
) AS seed(tracking_id, status, origin, destination, current_location, dispatch_date, estimated_delivery, progress, service)
WHERE NOT EXISTS (SELECT 1 FROM shipments WHERE tracking_id = seed.tracking_id);
