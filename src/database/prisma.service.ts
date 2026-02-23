import {
  Injectable,
  OnModuleInit,
  OnModuleDestroy,
  Logger,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService
  implements OnModuleInit, OnModuleDestroy
{
  private readonly logger = new Logger(PrismaService.name);
  private readonly prisma: PrismaClient;

  constructor(private readonly configService: ConfigService) {
    const databaseUrl = this.configService.get<string>('DATABASE_URL');

    if (!databaseUrl) {
      throw new Error('DATABASE_URL is not defined');
    }

    const adapter = new PrismaPg({
      connectionString: databaseUrl,
    });

    this.prisma = new PrismaClient({
      adapter,
      log: ['error', 'warn'], // production-safe logging
    });
  }

  get client(): PrismaClient {
    return this.prisma;
  }

  async onModuleInit() {
    try {
      await this.prisma.$connect();

      // Run lightweight query to verify connection
      await this.prisma.$queryRaw`SELECT 1`;

      this.logger.log('✅ Database connection established successfully');
    } catch (error) {
      this.logger.error('❌ Failed to connect to database');
      this.logger.error(error);

      // Crash application if DB not reachable
      process.exit(1);
    }
  }

  async onModuleDestroy() {
    await this.prisma.$disconnect();
    this.logger.log('Database connection closed');
  }
}