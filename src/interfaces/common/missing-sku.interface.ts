export interface MissingSku {
  sku: string;
  customerId: string;

  source: 'heron';
  detectedAt: Date;

  resolved: boolean;
}
