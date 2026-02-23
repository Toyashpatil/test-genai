import { IsString, IsNotEmpty, IsUrl } from 'class-validator';

export class EnrollVoiceDto {
  @IsString()
  @IsNotEmpty()
  consentVersion: string;

  @IsUrl()
  enrollmentAudioUrl: string;

  @IsString()
  @IsNotEmpty()
  transcript: string;
}