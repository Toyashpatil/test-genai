import { Injectable } from '@nestjs/common';

@Injectable()
export class ConsentService {
  async verifyConsent(
    rmId: string,
    version: string,
  ): Promise<boolean> {
    // Replace with real DB check
    return true;
  }
}