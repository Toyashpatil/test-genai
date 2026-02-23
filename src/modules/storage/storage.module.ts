import { Module } from '@nestjs/common';
import { ConfigService, ConfigModule } from '@nestjs/config';
import { StorageService } from './storage.service';
import { LocalStorageProvider } from './providers/local-storage.provider';
import { NutanixStorageProvider } from './providers/nutanix-storage.provider';

@Module({
  imports: [ConfigModule],
  providers: [
    {
      provide: 'STORAGE_PROVIDER',
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const providerType = config.get<string>('STORAGE_PROVIDER');

        if (providerType === 'nutanix') {
          return new NutanixStorageProvider(
            config.get<string>('NUTANIX_ENDPOINT')!,
            config.get<string>('NUTANIX_REGION')!,
            config.get<string>('NUTANIX_ACCESS_KEY')!,
            config.get<string>('NUTANIX_SECRET_KEY')!,
            config.get<string>('NUTANIX_BUCKET')!,
          );
        }

        return new LocalStorageProvider();
      },
    },
    StorageService,
  ],
  exports: [StorageService],
})
export class StorageModule {}