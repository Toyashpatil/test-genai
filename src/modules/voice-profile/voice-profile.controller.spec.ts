import { Test, TestingModule } from '@nestjs/testing';
import { VoiceProfileController } from './voice-profile.controller';

describe('VoiceProfileController', () => {
  let controller: VoiceProfileController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [VoiceProfileController],
    }).compile();

    controller = module.get<VoiceProfileController>(VoiceProfileController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
