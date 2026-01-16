import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, HydratedDocument } from 'mongoose';
import { createHash } from 'crypto';
import { ImportLog, ImportLogDocument } from '../../schemas/import-log.schema';

@Injectable()
export class ImportLogService {
  constructor(
    @InjectModel(ImportLog.name) private importLogModel: Model<ImportLogDocument>,
  ) {}

  // Calcola hash MD5 di un file
  hashFile(fileContent: string | Buffer): string {
    return createHash('md5').update(fileContent).digest('hex');
  }

  // Crea un log per un file importato
  async createLog(
    customerId: string,
    fileName: string,
    fileContent: string | Buffer,
  ): Promise<HydratedDocument<ImportLog>> {
    const fileHash = this.hashFile(fileContent);
    return this.importLogModel.create({
      customerId,
      fileName,
      fileHash,
      status: 'pending',
    });
  }

  // Aggiorna log dopo elaborazione
  async updateLog(
    logId: string,
    status: 'success' | 'error',
    errorMessage?: string,
  ) {
    return this.importLogModel.findByIdAndUpdate(
      logId,
      { status, errorMessage },
      { new: true },
    );
  }

  // Controlla se il file è già stato importato
  async exists(customerId: string, fileContent: string | Buffer): Promise<boolean> {
    const hash = this.hashFile(fileContent);
    const existing = await this.importLogModel.findOne({ customerId, fileHash: hash });
    return !!existing;
  }

  // Lista ultimi log per customer
  async findByCustomer(customerId: string) {
    return this.importLogModel
      .find({ customerId })
      .sort({ createdAt: -1 })
      .limit(20);
  }

  async findByHash(hash: string): Promise<ImportLog | null> {
    return this.importLogModel.findOne({ hash }).exec();
  }

  // 🧾 Crea un log "pending" all’inizio del processo
  async createPending(
    customerId: string,
    fileName: string,
    hash: string,
  ): Promise<ImportLog> {
    const log = new this.importLogModel({
      customerId,
      fileName,
      hash,
      status: 'pending',
      createdAt: new Date(),
    });
    return log.save();
  }

  async markSuccess(logId: string): Promise<ImportLog | null> {
    return this.importLogModel
      .findByIdAndUpdate(
        logId,
        { status: 'success', updatedAt: new Date() },
        { new: true },
      )
      .exec();
  }

  async markError(logId: string | undefined, message: string): Promise<ImportLog | null> {
    if (!logId) {
      const log = new this.importLogModel({
        customerId: 'unknown',
        fileName: 'unknown',
        hash: 'unknown',
        status: 'error',
        message,
        createdAt: new Date(),
      });
      return log.save();
    }

    return this.importLogModel
      .findByIdAndUpdate(
        logId,
        { status: 'error', message, updatedAt: new Date() },
        { new: true },
      )
      .exec();
  }
}
