/*
# Replace sample tracking with product sourcing enquiry storage

1. New Tables
- `product_enquiries` stores anonymous enquiries from international buyers who want to source products from India.
- `id` is the generated primary key.
- `full_name`, `company_name`, `business_email`, `phone`, `country` identify the person and business making the enquiry.
- `product_category`, `product_description`, `required_quantity`, `destination_country`, and `additional_requirements` capture the sourcing request.
- `created_at` records when the enquiry was submitted.

2. Modified Tables
- `shipments` keeps its existing structure for future real tracking integration, but the current demonstration records are removed.
- Public shipment read access is removed while no real tracking provider is connected.

3. Security
- Row level security is enabled on `product_enquiries`.
- Anonymous and authenticated visitors may submit product enquiries, but cannot read them back through the public client.
- Grants expose INSERT only for `product_enquiries`.
- Public SELECT access and the public read policy are removed from `shipments` until real tracking data is connected.

4. Important Notes
- Existing sample tracking rows with TLX identifiers are deleted because they were fictional demonstration data.
- The product enquiry table is intentionally separate from logistics quote requests so the two business divisions remain distinguishable for follow-up.
*/

CREATE TABLE IF NOT EXISTS product_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  company_name text,
  business_email text NOT NULL,
  phone text NOT NULL,
  country text NOT NULL,
  product_category text NOT NULL,
  product_description text NOT NULL,
  required_quantity text NOT NULL,
  destination_country text NOT NULL,
  additional_requirements text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE product_enquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON product_enquiries TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit a product enquiry" ON product_enquiries;
CREATE POLICY "Anyone can submit a product enquiry"
ON product_enquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DELETE FROM shipments
WHERE tracking_id IN ('TLX-2024-88412', 'TLX-2024-90251', 'TLX-2024-77310');

REVOKE SELECT ON shipments FROM anon, authenticated;
DROP POLICY IF EXISTS "Anyone can track a shipment" ON shipments;
