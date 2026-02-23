-- CreateEnum
CREATE TYPE "VoiceProfileStatus" AS ENUM ('ACTIVE', 'REVOKED', 'FAILED');

-- CreateEnum
CREATE TYPE "VoiceMessageStatus" AS ENUM ('QUEUED', 'PROCESSING', 'READY', 'FAILED', 'EXPIRED');

-- CreateTable
CREATE TABLE "VoiceConsent" (
    "id" TEXT NOT NULL,
    "rmId" TEXT NOT NULL,
    "version" TEXT NOT NULL,
    "signedAt" TIMESTAMP(3) NOT NULL,
    "artifactUrl" TEXT,
    "revoked" BOOLEAN NOT NULL DEFAULT false,
    "revokedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "VoiceConsent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VoiceProfile" (
    "id" TEXT NOT NULL,
    "rmId" TEXT NOT NULL,
    "provider" TEXT NOT NULL,
    "providerVoiceId" TEXT NOT NULL,
    "modelName" TEXT NOT NULL,
    "modelVersion" TEXT NOT NULL,
    "status" "VoiceProfileStatus" NOT NULL DEFAULT 'ACTIVE',
    "consentVersion" TEXT NOT NULL,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "revokedAt" TIMESTAMP(3),

    CONSTRAINT "VoiceProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VoiceMessage" (
    "id" TEXT NOT NULL,
    "rmId" TEXT NOT NULL,
    "customerId" TEXT NOT NULL,
    "voiceProfileId" TEXT NOT NULL,
    "messageText" TEXT NOT NULL,
    "normalizedText" TEXT,
    "language" TEXT NOT NULL,
    "providerRequestId" TEXT,
    "storagePath" TEXT,
    "audioUrl" TEXT,
    "durationSec" DOUBLE PRECISION,
    "status" "VoiceMessageStatus" NOT NULL DEFAULT 'QUEUED',
    "errorCode" TEXT,
    "traceId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "expiresAt" TIMESTAMP(3),

    CONSTRAINT "VoiceMessage_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "VoiceConsent_rmId_key" ON "VoiceConsent"("rmId");

-- CreateIndex
CREATE INDEX "VoiceConsent_rmId_idx" ON "VoiceConsent"("rmId");

-- CreateIndex
CREATE INDEX "VoiceProfile_rmId_idx" ON "VoiceProfile"("rmId");

-- CreateIndex
CREATE INDEX "VoiceProfile_providerVoiceId_idx" ON "VoiceProfile"("providerVoiceId");

-- CreateIndex
CREATE INDEX "VoiceProfile_status_idx" ON "VoiceProfile"("status");

-- CreateIndex
CREATE INDEX "VoiceMessage_rmId_idx" ON "VoiceMessage"("rmId");

-- CreateIndex
CREATE INDEX "VoiceMessage_customerId_idx" ON "VoiceMessage"("customerId");

-- CreateIndex
CREATE INDEX "VoiceMessage_voiceProfileId_idx" ON "VoiceMessage"("voiceProfileId");

-- CreateIndex
CREATE INDEX "VoiceMessage_status_idx" ON "VoiceMessage"("status");

-- CreateIndex
CREATE INDEX "VoiceMessage_traceId_idx" ON "VoiceMessage"("traceId");

-- AddForeignKey
ALTER TABLE "VoiceMessage" ADD CONSTRAINT "VoiceMessage_voiceProfileId_fkey" FOREIGN KEY ("voiceProfileId") REFERENCES "VoiceProfile"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
