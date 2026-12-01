export interface Shipment {
  id: string;
  tracking_id: string;
  status: string;
  origin: string;
  destination: string;
  current_location: string;
  dispatch_date: string;
  estimated_delivery: string;
  progress: number;
  service: string | null;
}

export interface TrackingStage {
  label: string;
  description: string;
  threshold: number;
}

export const TRACKING_STAGES: TrackingStage[] = [
  { label: 'Shipment Booked', description: 'Order confirmed and pickup scheduled', threshold: 0 },
  { label: 'Picked Up', description: 'Cargo collected and verified at origin', threshold: 20 },
  { label: 'In Transit', description: 'On the move through our carrier network', threshold: 40 },
  { label: 'Out for Delivery', description: 'Arrived at destination facility, final leg underway', threshold: 80 },
  { label: 'Delivered', description: 'Signed proof of delivery completed', threshold: 100 },
];

export function formatDate(value: string): string {
  return new Date(`${value}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
