/* eslint-disable @typescript-eslint/no-unsafe-argument */
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as xml2js from 'xml2js';
import * as fs from 'fs';
import { RawHeronProduct, RawHeronProductDocument } from '../../schemas/raw-heron-product.schema';
import { CustomerService } from '../customer/customer.service';
import * as path from 'path';
import { ImportLogService } from '../import-log/import-log.service';
import { Customer } from 'src/schemas/customer.schema';
import * as crypto from 'crypto';


@Injectable()
export class HeronService {
  constructor(
    @InjectModel(RawHeronProduct.name) private heronModel: Model<RawHeronProductDocument>,
    private readonly customerService: CustomerService,
    private readonly importLogService: ImportLogService
  ) {}

  // Importa file XML Heron per un customer
  async importFromCustomerFolder(customer: Customer): Promise<void> {
    const toWorkDir = path.join(customer.managementFolder, 'toWork');
    const workedDir = path.join(customer.managementFolder, 'worked');
    const errorDir = path.join(customer.managementFolder, 'error');

    const files = fs.readdirSync(toWorkDir).filter(f => f.endsWith('.xml'));

    for (const fileName of files) {
      const fullPath = path.join(toWorkDir, fileName);

      try {
        const buffer = fs.readFileSync(fullPath);
        const fileHash = this.calculateHash(buffer);

        // 🔎 controllo duplicato
        const alreadyImported = await this.importLogService.findByHash(fileHash);
        if (alreadyImported) {
          fs.renameSync(fullPath, path.join(workedDir, fileName));
          continue;
        }

        // 🧾 crea log
        const log = await this.importLogService.createPending(
          customer._id,
          fileName,
          fileHash,
        );

        // 🔄 parsing XML
        const xmlString = buffer.toString('utf-8');
        const parsed = await xml2js.parseStringPromise(xmlString);

        const products = parsed.Prodotti.Prodotto.map((p: any) => ({
          customerId: customer._id,
          sku: p.CodiceAIC[0],
          heronCode: p.CodiceAIC[0],
          qty: Number(p.Giacenza[0]),
          price: Number(p.PrezzoEShop[0].replace(',', '.')),
          sourceFile: fileName,
          importedAt: new Date(),
        }));

        await this.heronModel.insertMany(products);

        await this.importLogService.markSuccess(log._id);

        fs.renameSync(fullPath, path.join(workedDir, fileName));
      } catch (err) {
        console.error(err);

        await this.importLogService.markError(
          undefined,
          err.message ?? 'Errore importazione',
        );

        fs.renameSync(fullPath, path.join(errorDir, fileName));
      }
    }
  }

  async getByCustomer(customerId: string): Promise<RawHeronProduct[]> {
    return this.heronModel.find({ customerId }).exec();
  }

  async deleteAllByCustomer(customerId: string) {
    return this.heronModel.deleteMany({ customerId }).exec();
  }

  private getNextFileToWork(folder: string): string | null {
    const toWork = path.join(folder, 'toWork');

    if (!fs.existsSync(toWork)) {
      throw new Error(`Cartella toWork non trovata: ${toWork}`);
    }

    const files = fs.readdirSync(toWork)
      .filter(f => f.endsWith('.xml'));

    if (!files.length) {
      return null;
    }

    return path.join(toWork, files[0]);
  }

  private lockFile(filePath: string): string {
    const lockedPath = `${filePath}.lock`;
    fs.renameSync(filePath, lockedPath);
    return lockedPath;
  }

  private moveFile(
    filePath: string,
    folder: string,
    target: 'worked' | 'error',
  ) 
  {
    const fileName = path.basename(filePath).replace('.lock', '');
    const targetDir = path.join(folder, target);

    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    fs.renameSync(
      filePath,
      path.join(targetDir, fileName),
    );
  }

  private calculateHash(buffer: Buffer): string {
    return crypto.createHash('sha256').update(buffer).digest('hex');
  }
}
