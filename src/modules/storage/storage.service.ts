import { Injectable, Inject } from '@nestjs/common';
import type { StorageProvider } from './interfaces/storage.interface';

@Injectable()
export class StorageService {
  constructor(
    @Inject('STORAGE_PROVIDER')
    private readonly provider: StorageProvider,
  ) {}

  async upload(
    key: string,
    file: Buffer,
    contentType: string,
  ): Promise<void> {
    return this.provider.upload(key, file, contentType);
  }

  async generateSignedUrl(
    key: string,
    expiresIn = 300,
  ): Promise<string> {
    return this.provider.generateSignedUrl(key, expiresIn);
  }
}