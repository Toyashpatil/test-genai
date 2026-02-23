export interface StorageProvider {
  upload(
    key: string,
    file: Buffer,
    contentType: string,
  ): Promise<void>;

  generateSignedUrl(key: string, expiresIn: number): Promise<string>;
}