import { cache } from "react";
import { prisma } from "@/lib/db/prisma";
import type { PublicPropertyDetail, PublicImage } from "@/types/public-property";

/**
 * Fetch a single published property by slug.
 * Returns null if the slug doesn't exist OR the property is not PUBLISHED.
 *
 * Wrapped in React.cache to deduplicate calls within the same render
 * (generateMetadata + page component both call this).
 */
export const getPublicPropertyBySlug = cache(
  async (slug: string): Promise<PublicPropertyDetail | null> => {
    const row = await prisma.property.findUnique({
      where: { slug },
      select: {
        id: true,
        code: true,
        slug: true,
        title: true,
        description: true,
        segment: true,
        propertyType: true,
        operationType: true,
        publishStatus: true,
        featured: true,
        department: true,
        locality: true,
        neighborhood: true,
        addressText: true,
        price: true,
        currency: true,
        priceOnRequest: true,
        images: {
          orderBy: { sortOrder: "asc" },
          select: {
            id: true,
            url: true,
            altText: true,
            isCover: true,
            sortOrder: true,
          },
        },
        urbanDetails: {
          select: {
            bedrooms: true,
            bathrooms: true,
            garages: true,
            areaBuiltM2: true,
            areaTotalM2: true,
            floors: true,
            expenses: true,
            expensesCurrency: true,
            hasElevator: true,
            hasPool: true,
            hasGarden: true,
            hasStorageRoom: true,
            hasLaundry: true,
            hasSecurity: true,
            hasGym: true,
            allowsPets: true,
            age: true,
            condition: true,
          },
        },
        ruralDetails: {
          select: {
            areaHectares: true,
            coneatIndex: true,
            primaryUse: true,
            secondaryUse: true,
            hasWater: true,
            waterNotes: true,
            hasElectricity: true,
            hasMainHouse: true,
            hasStaffHouse: true,
            hasShed: true,
            hasCorrals: true,
            hasLoadingDock: true,
            hasFencing: true,
            hasInternalRoads: true,
            hasStreamOrRiver: true,
            hasNativeForest: true,
            forestedAreaHectares: true,
            forestryPriority: true,
            improvementsNotes: true,
            soilNotes: true,
            infrastructureNotes: true,
          },
        },
      },
    });

    // Not found or not published — treat equally to prevent enumeration
    if (!row || row.publishStatus !== "PUBLISHED") return null;

    const images: PublicImage[] = row.images.map((img) => ({
      id: img.id,
      url: img.url,
      altText: img.altText,
      isCover: img.isCover,
      sortOrder: img.sortOrder,
    }));

    return {
      id: row.id,
      code: row.code,
      slug: row.slug,
      title: row.title,
      description: row.description,
      segment: row.segment as PublicPropertyDetail["segment"],
      propertyType: row.propertyType as PublicPropertyDetail["propertyType"],
      operationType: row.operationType as PublicPropertyDetail["operationType"],
      featured: row.featured,
      department: row.department,
      locality: row.locality,
      neighborhood: row.neighborhood,
      addressText: row.addressText,
      price: row.price ? Number(row.price) : null,
      currency: row.currency,
      priceOnRequest: row.priceOnRequest,
      images,
      urbanDetails: row.urbanDetails
        ? {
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
          }
        : null,
      ruralDetails: row.ruralDetails
        ? {
            areaHectares: Number(row.ruralDetails.areaHectares),
            coneatIndex: row.ruralDetails.coneatIndex
              ? Number(row.ruralDetails.coneatIndex)
              : null,
            primaryUse:
              row.ruralDetails.primaryUse as PublicPropertyDetail["ruralDetails"] extends null
                ? never
                : NonNullable<
                    PublicPropertyDetail["ruralDetails"]
                  >["primaryUse"],
            secondaryUse:
              (row.ruralDetails.secondaryUse as NonNullable<
                PublicPropertyDetail["ruralDetails"]
              >["secondaryUse"]) ?? null,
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
    };
  }
);
