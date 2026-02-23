import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './modules/auth/auth.module';
import { ComplianceModule } from './modules/compliance/compliance.module';
import { VoiceProfileModule } from './modules/voice-profile/voice-profile.module';
import { VoiceMessageModule } from './modules/voice-message/voice-message.module';
import { AiAdapterModule } from './modules/ai-adapter/ai-adapter.module';
import { StorageModule } from './modules/storage/storage.module';
import { HealthModule } from './modules/health/health.module';
import { MonitoringModule } from './modules/monitoring/monitoring.module';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './database/prisma.module';
import { AiAdapterService } from './modules/ai-adapter/ai-adapter.service';
import { ConsentModule } from './modules/consent/consent.module';


@Module({
  imports: [ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',   // ← add this explicitly
    }),AuthModule, ComplianceModule, VoiceProfileModule, VoiceMessageModule, AiAdapterModule, StorageModule, HealthModule, MonitoringModule,PrismaModule, ConsentModule],
  controllers: [AppController],
  providers: [AppService, AiAdapterService],
})
export class AppModule {}
