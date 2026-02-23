import { StorageProvider } from '../interfaces/storage.interface';
import { promises as fs } from 'fs';
import * as path from 'path';

export class LocalStorageProvider implements StorageProvider {
  private readonly basePath = path.join(process.cwd(), 'static');

  async upload(
    key: string,
    file: Buffer,
    contentType: string,
  ): Promise<void> {
    const fullPath = path.join(this.basePath, key);

    await fs.mkdir(path.dirname(fullPath), { recursive: true });
    await fs.writeFile(fullPath, file);
  }

  async generateSignedUrl(
    key: string,
    expiresIn: number,
  ): Promise<string> {
    return `http://localhost:3000/static/${key}`;
  }
}