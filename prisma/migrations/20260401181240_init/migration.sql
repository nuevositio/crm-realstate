-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('ADMIN', 'AGENT');

-- CreateEnum
CREATE TYPE "PropertySegment" AS ENUM ('URBAN', 'RURAL');

-- CreateEnum
CREATE TYPE "PropertyType" AS ENUM ('HOUSE', 'APARTMENT', 'URBAN_LAND', 'COMMERCIAL', 'OFFICE', 'WAREHOUSE', 'FARM_AGRICULTURAL', 'FARM_LIVESTOCK', 'FARM_MIXED', 'FARM_FORESTRY', 'FARM_DAIRY', 'FARM_RICE', 'CHACRA', 'RURAL_FRACTION', 'QUINTA', 'MIXED_ESTABLISHMENT');

-- CreateEnum
CREATE TYPE "OperationType" AS ENUM ('SALE', 'RENT');

-- CreateEnum
CREATE TYPE "PublishStatus" AS ENUM ('DRAFT', 'PUBLISHED', 'ARCHIVED');

-- CreateEnum
CREATE TYPE "LeadStatus" AS ENUM ('NEW', 'CONTACTED', 'VISIT_SCHEDULED', 'INTERESTED', 'CLOSED', 'DISCARDED');

-- CreateEnum
CREATE TYPE "LeadSource" AS ENUM ('WEB_PROPERTY_FORM', 'WEB_CONTACT_FORM', 'PHONE', 'WHATSAPP', 'EMAIL', 'MANUAL');

-- CreateEnum
CREATE TYPE "RuralUseType" AS ENUM ('AGRICULTURAL', 'LIVESTOCK', 'MIXED', 'FORESTRY', 'DAIRY', 'RICE', 'INTENSIVE', 'RECREATIONAL', 'TOURISM');

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "supabaseId" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "role" "UserRole" NOT NULL DEFAULT 'AGENT',
    "avatarUrl" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "properties" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "segment" "PropertySegment" NOT NULL,
    "propertyType" "PropertyType" NOT NULL,
    "operationType" "OperationType" NOT NULL,
    "publishStatus" "PublishStatus" NOT NULL DEFAULT 'DRAFT',
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "department" TEXT NOT NULL,
    "locality" TEXT NOT NULL,
    "addressText" TEXT,
    "neighborhood" TEXT,
    "latitude" DECIMAL(10,7),
    "longitude" DECIMAL(10,7),
    "price" DECIMAL(14,2),
    "currency" TEXT NOT NULL DEFAULT 'USD',
    "priceOnRequest" BOOLEAN NOT NULL DEFAULT false,
    "agentId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "properties_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "property_images" (
    "id" TEXT NOT NULL,
    "propertyId" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "storagePath" TEXT NOT NULL,
    "altText" TEXT,
    "isCover" BOOLEAN NOT NULL DEFAULT false,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "property_images_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "property_urban_details" (
    "id" TEXT NOT NULL,
    "propertyId" TEXT NOT NULL,
    "bedrooms" INTEGER,
    "bathrooms" INTEGER,
    "garages" INTEGER,
    "areaBuiltM2" DECIMAL(10,2),
    "areaTotalM2" DECIMAL(10,2),
    "floors" INTEGER,
    "expenses" DECIMAL(10,2),
    "expensesCurrency" TEXT,
    "hasElevator" BOOLEAN NOT NULL DEFAULT false,
    "hasPool" BOOLEAN NOT NULL DEFAULT false,
    "hasGarden" BOOLEAN NOT NULL DEFAULT false,
    "hasStorageRoom" BOOLEAN NOT NULL DEFAULT false,
    "hasLaundry" BOOLEAN NOT NULL DEFAULT false,
    "hasSecurity" BOOLEAN NOT NULL DEFAULT false,
    "hasGym" BOOLEAN NOT NULL DEFAULT false,
    "allowsPets" BOOLEAN NOT NULL DEFAULT false,
    "age" INTEGER,
    "condition" TEXT,
    "heatingType" TEXT,

    CONSTRAINT "property_urban_details_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "property_rural_details" (
    "id" TEXT NOT NULL,
    "propertyId" TEXT NOT NULL,
    "areaHectares" DECIMAL(12,2) NOT NULL,
    "coneatIndex" DECIMAL(6,2),
    "primaryUse" "RuralUseType" NOT NULL,
    "secondaryUse" "RuralUseType",
    "hasWater" BOOLEAN NOT NULL DEFAULT false,
    "waterNotes" TEXT,
    "hasElectricity" BOOLEAN NOT NULL DEFAULT false,
    "hasMainHouse" BOOLEAN NOT NULL DEFAULT false,
    "hasStaffHouse" BOOLEAN NOT NULL DEFAULT false,
    "hasShed" BOOLEAN NOT NULL DEFAULT false,
    "hasCorrals" BOOLEAN NOT NULL DEFAULT false,
    "hasLoadingDock" BOOLEAN NOT NULL DEFAULT false,
    "hasFencing" BOOLEAN NOT NULL DEFAULT false,
    "hasInternalRoads" BOOLEAN NOT NULL DEFAULT false,
    "hasStreamOrRiver" BOOLEAN NOT NULL DEFAULT false,
    "hasNativeForest" BOOLEAN NOT NULL DEFAULT false,
    "forestedAreaHectares" DECIMAL(10,2),
    "forestryPriority" BOOLEAN NOT NULL DEFAULT false,
    "improvementsNotes" TEXT,
    "soilNotes" TEXT,
    "infrastructureNotes" TEXT,

    CONSTRAINT "property_rural_details_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "leads" (
    "id" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "message" TEXT,
    "status" "LeadStatus" NOT NULL DEFAULT 'NEW',
    "source" "LeadSource" NOT NULL DEFAULT 'WEB_PROPERTY_FORM',
    "propertyId" TEXT,
    "assignedToId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "leads_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "lead_notes" (
    "id" TEXT NOT NULL,
    "leadId" TEXT NOT NULL,
    "authorId" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "lead_notes_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_supabaseId_key" ON "users"("supabaseId");

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "properties_code_key" ON "properties"("code");

-- CreateIndex
CREATE UNIQUE INDEX "properties_slug_key" ON "properties"("slug");

-- CreateIndex
CREATE INDEX "properties_segment_idx" ON "properties"("segment");

-- CreateIndex
CREATE INDEX "properties_propertyType_idx" ON "properties"("propertyType");

-- CreateIndex
CREATE INDEX "properties_publishStatus_idx" ON "properties"("publishStatus");

-- CreateIndex
CREATE INDEX "properties_operationType_idx" ON "properties"("operationType");

-- CreateIndex
CREATE INDEX "properties_department_locality_idx" ON "properties"("department", "locality");

-- CreateIndex
CREATE INDEX "properties_agentId_idx" ON "properties"("agentId");

-- CreateIndex
CREATE INDEX "property_images_propertyId_idx" ON "property_images"("propertyId");

-- CreateIndex
CREATE UNIQUE INDEX "property_urban_details_propertyId_key" ON "property_urban_details"("propertyId");

-- CreateIndex
CREATE UNIQUE INDEX "property_rural_details_propertyId_key" ON "property_rural_details"("propertyId");

-- CreateIndex
CREATE INDEX "leads_status_idx" ON "leads"("status");

-- CreateIndex
CREATE INDEX "leads_propertyId_idx" ON "leads"("propertyId");

-- CreateIndex
CREATE INDEX "leads_assignedToId_idx" ON "leads"("assignedToId");

-- CreateIndex
CREATE INDEX "lead_notes_leadId_idx" ON "lead_notes"("leadId");

-- AddForeignKey
ALTER TABLE "properties" ADD CONSTRAINT "properties_agentId_fkey" FOREIGN KEY ("agentId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "property_images" ADD CONSTRAINT "property_images_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "properties"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "property_urban_details" ADD CONSTRAINT "property_urban_details_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "properties"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "property_rural_details" ADD CONSTRAINT "property_rural_details_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "properties"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "leads" ADD CONSTRAINT "leads_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "properties"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "leads" ADD CONSTRAINT "leads_assignedToId_fkey" FOREIGN KEY ("assignedToId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "lead_notes" ADD CONSTRAINT "lead_notes_leadId_fkey" FOREIGN KEY ("leadId") REFERENCES "leads"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "lead_notes" ADD CONSTRAINT "lead_notes_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
