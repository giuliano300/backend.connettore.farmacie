import { Body, Controller, Param, Post } from "@nestjs/common";
import { EnrichedService } from "../enriched/enriched.service";
import { HeronService } from "../heron/heron.service";
import { MagentoService } from "../magento/magento.service";
import { CustomerService } from "../customer/customer.service";

@Controller('sync')
export class SyncController {
  constructor(
    private readonly heronService: HeronService,
    private readonly enrichedService: EnrichedService,
    private readonly magentoService: MagentoService,
    private readonly customerService: CustomerService
  ) {}

  @Post('customer/:customerId/heron')
  async syncHeron(
    @Param('customerId') customerId: string
  ) {
    // 1️⃣ processa XML Heron per questo customer
    const raw = await this.heronService.importFromFile(customerId);

    // 2️⃣ arricchisce prodotti con Farmamedia e Supplier
    const enriched = await this.enrichedService.enrichProducts(raw);

    // 3️⃣ invia a Magento (specifico per questo customer)
    await this.magentoService.pushProductsToMagento(enriched);

    return { customerId, count: enriched.length };
  }
    @Post('all-heron')
    async syncAllCustomers() {
        // 1️⃣ Recupera tutti i customer attivi
        const customers = await this.customerService.findAllActive();

        // 2️⃣ Per ogni customer prendi il file XML da Heron (ipotizzando funzione nel service)
        const syncPromises = customers.map(async customer => {
            // processa Heron
            const raw = await this.heronService.importFromFile(customer._id);

            // arricchisci prodotti
            const enriched = await this.enrichedService.enrichProducts(raw);

            // invia a Magento
            await this.magentoService.pushProductsToMagento(enriched);

            return { customerId: customer._id, count: enriched.length };
        });

        // 3️⃣ Esegui tutte le sincronizzazioni in parallelo
        const results = await Promise.all(syncPromises);

        return { synced: results.length, details: results };
    }
}

