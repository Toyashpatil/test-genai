import {
  Injectable,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { EnrollVoiceDto } from './dto/enroll-voice.dto';
import { EnrollResponseDto } from './dto/enroll-response.dto';
import { AiAdapterService } from '../ai-adapter/ai-adapter.service';
import {
  VoiceProfileStatus,
  AuditAction,
} from '@prisma/client';

@Injectable()
export class VoiceProfileService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly aiAdapter: AiAdapterService,
  ) {}

  async enroll(
    rmId: string,
    dto: EnrollVoiceDto,
  ): Promise<EnrollResponseDto> {
    // 1️⃣ Validate Consent
    const consent = await this.prisma.client.voiceConsent.findUnique({
      where: { rmId },
    });

    if (!consent || consent.revoked) {
      throw new BadRequestException(
        'Valid active consent not found',
      );
    }

    if (consent.version !== dto.consentVersion) {
      throw new BadRequestException(
        'Consent version mismatch',
      );
    }

    // 2️⃣ Clone Voice via AI Adapter
    const aiResponse = await this.aiAdapter.cloneVoice({
      rmId,
      audioUrl: dto.enrollmentAudioUrl,
      transcript: dto.transcript,
    });

    // 3️⃣ Revoke existing ACTIVE profiles
    await this.prisma.client.voiceProfile.updateMany({
      where: {
        rmId,
        status: VoiceProfileStatus.ACTIVE,
      },
      data: {
        status: VoiceProfileStatus.REVOKED,
        revokedAt: new Date(),
      },
    });

    // 4️⃣ Create new VoiceProfile
    const profile =
      await this.prisma.client.voiceProfile.create({
        data: {
          rmId,
          provider: 'saksham',
          providerVoiceId: aiResponse.providerVoiceId,
          modelName: aiResponse.modelName,
          modelVersion: aiResponse.modelVersion,
          status: VoiceProfileStatus.ACTIVE,
          consentVersion: dto.consentVersion,
          metadata: {
            enrollmentAudioUrl: dto.enrollmentAudioUrl,
          },
        },
      });

    // 5️⃣ Audit Log
    await this.prisma.client.auditLog.create({
      data: {
        action: AuditAction.VOICE_ENROLLED,
        actorId: rmId,
        entityType: 'VoiceProfile',
        entityId: profile.id,
        metadata: {
          providerVoiceId: aiResponse.providerVoiceId,
        },
      },
    });

    // 6️⃣ Return response (literal-safe)
    const STATUS: 'ENROLLED' = 'ENROLLED';

    return {
      status: STATUS,
      rmId,
      voiceProfileId: profile.id,
      providerVoiceId: aiResponse.providerVoiceId,
    };
  }
}