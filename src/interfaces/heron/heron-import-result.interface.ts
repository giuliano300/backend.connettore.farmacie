export interface HeronImportResult {
  customerId: string;
  totalRows: number;
  validProducts: number;
  skippedProducts: number;
  missingFarmamediaSku: string[];
}
