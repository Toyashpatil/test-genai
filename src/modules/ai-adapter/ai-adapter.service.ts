import { Injectable } from '@nestjs/common';

@Injectable()
export class AiAdapterService {
  async cloneVoice(params: {
    rmId: string;
    audioUrl: string;
    transcript: string;
  }): Promise<{
    providerVoiceId: string;
    modelName: string;
    modelVersion: string;
  }> {
    // For now simulate Saksham
    return {
      providerVoiceId: `voice_${params.rmId}_${Date.now()}`,
      modelName: 'qwen-tts',
      modelVersion: '1.0',
    };
  }
}