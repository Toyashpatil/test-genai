import {
  Controller,
  Post,
  Body,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';
import { VoiceProfileService } from './voice-profile.service';
import { EnrollVoiceDto } from './dto/enroll-voice.dto';
import { EnrollResponseDto } from './dto/enroll-response.dto';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import type {AuthenticatedUser } from 'src/common/decorators/current-user.decorator';

@Controller('v1/voice')
export class VoiceProfileController {
  constructor(
    private readonly voiceProfileService: VoiceProfileService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post('enroll')
  async enroll(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: EnrollVoiceDto,
  ): Promise<EnrollResponseDto> {
    return this.voiceProfileService.enroll(user.rmId, dto);
  }
}