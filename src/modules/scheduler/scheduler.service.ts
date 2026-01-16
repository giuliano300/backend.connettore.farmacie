
import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { HeronService } from '../heron/heron.service';
import { FarmamediaService } from '../farmamedia/farmamedia.service';
import { SupplierService } from '../supplier/supplier.service';
import { EnrichedService } from '../enriched/enriched.service';
import { MagentoService } from '../magento/magento.service';
import * as path from 'path';

@Injectable()
export class SchedulerService {
  private readonly logger = new Logger(SchedulerService.name);

  constructor(
    private heronService: HeronService,
    private farmamediaService: FarmamediaService,
    private supplierService: SupplierService,
    private enrichedService: EnrichedService,
    private magentoService: MagentoService,
  ) {}

  // --- Cron per importazione Heron + arricchimento (ore 02:30) ---
  @Cron('0 30 2 * * *') // ogni giorno alle 02:30
  async handleImport() {
    this.logger.log('Avvio importazione Heron');

    const customers = await this.getCustomers(); // recupera lista farmacie / clienti

    for (const customer of customers) {
      const filePath = path.join(__dirname, '..', '..', 'test-files', `${customer.id}-heron.xml`);
      try {
        const rawProducts = await this.heronService.importFromFile(customer.id, filePath);

        await this.enrichedService.enrichProducts(rawProducts);

        this.logger.log(`Importazione completata per customer ${customer.id}`);
      } catch (err) {
        this.logger.error(`Errore importazione customer ${customer.id}: ${err.message}`);
      }
    }
  }

  // --- Cron per aggiornamento prezzi/quantità e Magento (ore 16:30) ---
  @Cron('0 30 16 * * *') // ogni giorno alle 16:30
  async handleUpdate() {
    this.logger.log('Avvio aggiornamento prodotti Magento');

    const customers = await this.getCustomers();

    for (const customer of customers) {
      try {
        const enriched = await this.enrichedService.getReadyForMagento(customer.id);

        const pushed = await this.magentoService.pushProductsToMagento(enriched);

        this.logger.log(`Prodotti aggiornati su Magento per customer ${customer.id}: ${pushed}`);
      } catch (err) {
        this.logger.error(`Errore aggiornamento Magento customer ${customer.id}: ${err.message}`);
      }
    }
  }

  // Simula fetch dei customer dal DB o config
  private async getCustomers(): Promise<{ id: string; name: string }[]> {
    return [
      { id: 'customer1', name: 'Farmacia Rossi' },
      { id: 'customer2', name: 'Farmacia Bianchi' },
    ];
  }
}
