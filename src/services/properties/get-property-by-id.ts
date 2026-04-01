import { prisma } from "@/lib/db/prisma";
import type { Property } from "@/types/property";

export async function getPropertyById(id: string): Promise<Property | null> {
  const row = await prisma.property.findUnique({
    where: { id },
    include: {
      images: { orderBy: { sortOrder: "asc" } },
      urbanDetails: true,
      ruralDetails: true,
      agent: {
        select: { id: true, fullName: true, email: true, avatarUrl: true, role: true },
      },
    },
  });

  if (!row) return null;

  return {
    id: row.id,
    code: row.code,
    slug: row.slug,
    title: row.title,
    description: row.description,
    segment: row.segment as Property["segment"],
    propertyType: row.propertyType as Property["propertyType"],
    operationType: row.operationType as Property["operationType"],
    publishStatus: row.publishStatus as Property["publishStatus"],
    featured: row.featured,
    department: row.department,
    locality: row.locality,
    addressText: row.addressText,
    neighborhood: row.neighborhood,
    latitude: row.latitude ? Number(row.latitude) : null,
    longitude: row.longitude ? Number(row.longitude) : null,
    price: row.price ? Number(row.price) : null,
    currency: row.currency,
    priceOnRequest: row.priceOnRequest,
    agentId: row.agentId,
    agent: row.agent ?? undefined,
    images: row.images,
    urbanDetails: row.urbanDetails
      ? {
          id: row.urbanDetails.id,
          propertyId: row.urbanDetails.propertyId,
          bedrooms: row.urbanDetails.bedrooms,
          bathrooms: row.urbanDetails.bathrooms,
          garages: row.urbanDetails.garages,
          areaBuiltM2: row.urbanDetails.areaBuiltM2
            ? Number(row.urbanDetails.areaBuiltM2)
            : null,
          areaTotalM2: row.urbanDetails.areaTotalM2
            ? Number(row.urbanDetails.areaTotalM2)
            : null,
          floors: row.urbanDetails.floors,
          expenses: row.urbanDetails.expenses
            ? Number(row.urbanDetails.expenses)
            : null,
          expensesCurrency: row.urbanDetails.expensesCurrency,
          hasElevator: row.urbanDetails.hasElevator,
          hasPool: row.urbanDetails.hasPool,
          hasGarden: row.urbanDetails.hasGarden,
          hasStorageRoom: row.urbanDetails.hasStorageRoom,
          hasLaundry: row.urbanDetails.hasLaundry,
          hasSecurity: row.urbanDetails.hasSecurity,
          hasGym: row.urbanDetails.hasGym,
          allowsPets: row.urbanDetails.allowsPets,
          age: row.urbanDetails.age,
          condition: row.urbanDetails.condition,
          heatingType: row.urbanDetails.heatingType,
        }
      : null,
    ruralDetails: row.ruralDetails
      ? {
          id: row.ruralDetails.id,
          propertyId: row.ruralDetails.propertyId,
          areaHectares: Number(row.ruralDetails.areaHectares),
          coneatIndex: row.ruralDetails.coneatIndex
            ? Number(row.ruralDetails.coneatIndex)
            : null,
          primaryUse: row.ruralDetails.primaryUse as NonNullable<Property["ruralDetails"]>["primaryUse"],
          secondaryUse: row.ruralDetails.secondaryUse as NonNullable<Property["ruralDetails"]>["secondaryUse"],
          hasWater: row.ruralDetails.hasWater,
          waterNotes: row.ruralDetails.waterNotes,
          hasElectricity: row.ruralDetails.hasElectricity,
          hasMainHouse: row.ruralDetails.hasMainHouse,
          hasStaffHouse: row.ruralDetails.hasStaffHouse,
          hasShed: row.ruralDetails.hasShed,
          hasCorrals: row.ruralDetails.hasCorrals,
          hasLoadingDock: row.ruralDetails.hasLoadingDock,
          hasFencing: row.ruralDetails.hasFencing,
          hasInternalRoads: row.ruralDetails.hasInternalRoads,
          hasStreamOrRiver: row.ruralDetails.hasStreamOrRiver,
          hasNativeForest: row.ruralDetails.hasNativeForest,
          forestedAreaHectares: row.ruralDetails.forestedAreaHectares
            ? Number(row.ruralDetails.forestedAreaHectares)
            : null,
          forestryPriority: row.ruralDetails.forestryPriority,
          improvementsNotes: row.ruralDetails.improvementsNotes,
          soilNotes: row.ruralDetails.soilNotes,
          infrastructureNotes: row.ruralDetails.infrastructureNotes,
        }
      : null,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}
