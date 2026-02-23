import { Module } from '@nestjs/common';
import { ConsentService } from './consent.service';

@Module({
  providers: [ConsentService]
})
export class ConsentModule {}
