import { Test, TestingModule } from '@nestjs/testing';
import { AiAdapterService } from './ai-adapter.service';

describe('AiAdapterService', () => {
  let service: AiAdapterService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AiAdapterService],
    }).compile();

    service = module.get<AiAdapterService>(AiAdapterService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
