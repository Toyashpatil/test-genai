import { Module } from '@nestjs/common';
import { AiAdapterService } from './ai-adapter.service';

@Module({
  providers: [AiAdapterService],
  exports: [AiAdapterService], // 🔥 VERY IMPORTANT
})
export class AiAdapterModule {}