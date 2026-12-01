/*
# Add shipment update enquiry storage

1. New Tables
- `shipment_enquiries` stores requests for updates when live tracking is not connected.
- `id` is the generated primary key.
- `full_name`, `business_email`, and `phone` identify the requester.
- `reference_number` stores the customer’s booking or shipment reference.
- `message` stores the requested update details.
- `created_at` records when the request was submitted.

2. Security
- Row level security is enabled on `shipment_enquiries`.
- Anonymous and authenticated visitors may submit an update request, but cannot read submissions through the public client.
- Grants expose INSERT only.

3. Important Notes
- This table intentionally does not contain shipment status, locations, dates, or progress because no live tracking provider is connected.
*/

CREATE TABLE IF NOT EXISTS shipment_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  business_email text NOT NULL,
  phone text,
  reference_number text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE shipment_enquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON shipment_enquiries TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit a shipment update enquiry" ON shipment_enquiries;
CREATE POLICY "Anyone can submit a shipment update enquiry"
ON shipment_enquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);
