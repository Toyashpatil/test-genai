import { Module } from '@nestjs/common';
import { VoiceProfileController } from './voice-profile.controller';
import { VoiceProfileService } from './voice-profile.service';
import { AiAdapterModule } from '../ai-adapter/ai-adapter.module';
import { ComplianceModule } from '../compliance/compliance.module';

@Module({
  imports: [AiAdapterModule, ComplianceModule],
  controllers: [VoiceProfileController],
  providers: [VoiceProfileService],
})
export class VoiceProfileModule {}