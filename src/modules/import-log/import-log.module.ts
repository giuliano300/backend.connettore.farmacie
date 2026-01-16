import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ImportLog, ImportLogSchema } from '../../schemas/import-log.schema';
import { ImportLogService } from './import-log.service';

@Module({
  imports: [
     MongooseModule.forFeature([{ name: ImportLog.name, schema: ImportLogSchema }]),
  ],
  providers: [ImportLogService],
  exports: [ImportLogService],
})
export class ImportLogModule {}
