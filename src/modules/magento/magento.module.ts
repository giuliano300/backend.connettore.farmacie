import { Module } from '@nestjs/common';
import { MagentoService } from './magento.service';
import { MagentoController } from './magento.controller';

@Module({
  providers: [MagentoService],
  exports: [MagentoService],
  controllers: [MagentoController]
})
export class MagentoModule {}
