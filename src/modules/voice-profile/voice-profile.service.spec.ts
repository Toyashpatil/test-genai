import { Test, TestingModule } from '@nestjs/testing';
import { VoiceProfileService } from './voice-profile.service';

describe('VoiceProfileService', () => {
  let service: VoiceProfileService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [VoiceProfileService],
    }).compile();

    service = module.get<VoiceProfileService>(VoiceProfileService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
