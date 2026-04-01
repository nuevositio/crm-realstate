import { prisma } from "@/lib/db/prisma";
import { generatePropertyCode } from "@/lib/utils/generate-code";
import { slugify } from "@/lib/utils/slugify";
import type { CreatePropertyInput } from "@/lib/validations/property";
import type { Property } from "@/types/property";
import { getPropertyById } from "./get-property-by-id";

export async function createProperty(
  input: CreatePropertyInput,
  agentId: string
): Promise<Property> {
  // Generate unique code and slug, retrying on collision
  let code = generatePropertyCode();
  let slug = slugify(input.title);

  // Ensure slug uniqueness
  const existingSlug = await prisma.property.findUnique({ where: { slug } });
  if (existingSlug) {
    slug = `${slug}-${Date.now()}`;
  }

  const property = await prisma.property.create({
    data: {
      code,
      slug,
      title: input.title,
      description: input.description ?? null,
      segment: input.segment,
      propertyType: input.propertyType,
      operationType: input.operationType,
      publishStatus: input.publishStatus ?? "DRAFT",
      featured: input.featured ?? false,
      department: input.department,
      locality: input.locality,
      addressText: input.addressText ?? null,
      neighborhood: input.neighborhood ?? null,
      latitude: input.latitude ?? null,
      longitude: input.longitude ?? null,
      price: input.price ?? null,
      currency: input.currency ?? "USD",
      priceOnRequest: input.priceOnRequest ?? false,
      agentId,
      urbanDetails:
        input.segment === "URBAN" && input.urbanDetails
          ? {
              create: {
                bedrooms: input.urbanDetails.bedrooms ?? null,
                bathrooms: input.urbanDetails.bathrooms ?? null,
                garages: input.urbanDetails.garages ?? null,
                areaBuiltM2: input.urbanDetails.areaBuiltM2 ?? null,
                areaTotalM2: input.urbanDetails.areaTotalM2 ?? null,
                floors: input.urbanDetails.floors ?? null,
                expenses: input.urbanDetails.expenses ?? null,
                expensesCurrency: input.urbanDetails.expensesCurrency ?? null,
                hasElevator: input.urbanDetails.hasElevator ?? false,
                hasPool: input.urbanDetails.hasPool ?? false,
                hasGarden: input.urbanDetails.hasGarden ?? false,
                hasStorageRoom: input.urbanDetails.hasStorageRoom ?? false,
                hasLaundry: input.urbanDetails.hasLaundry ?? false,
                hasSecurity: input.urbanDetails.hasSecurity ?? false,
                hasGym: input.urbanDetails.hasGym ?? false,
                allowsPets: input.urbanDetails.allowsPets ?? false,
                age: input.urbanDetails.age ?? null,
                condition: input.urbanDetails.condition ?? null,
                heatingType: input.urbanDetails.heatingType ?? null,
              },
            }
          : undefined,
      ruralDetails:
        input.segment === "RURAL" && input.ruralDetails
          ? {
              create: {
                areaHectares: input.ruralDetails.areaHectares,
                coneatIndex: input.ruralDetails.coneatIndex ?? null,
                primaryUse: input.ruralDetails.primaryUse,
                secondaryUse: input.ruralDetails.secondaryUse ?? null,
                hasWater: input.ruralDetails.hasWater ?? false,
                waterNotes: input.ruralDetails.waterNotes ?? null,
                hasElectricity: input.ruralDetails.hasElectricity ?? false,
                hasMainHouse: input.ruralDetails.hasMainHouse ?? false,
                hasStaffHouse: input.ruralDetails.hasStaffHouse ?? false,
                hasShed: input.ruralDetails.hasShed ?? false,
                hasCorrals: input.ruralDetails.hasCorrals ?? false,
                hasLoadingDock: input.ruralDetails.hasLoadingDock ?? false,
                hasFencing: input.ruralDetails.hasFencing ?? false,
                hasInternalRoads: input.ruralDetails.hasInternalRoads ?? false,
                hasStreamOrRiver: input.ruralDetails.hasStreamOrRiver ?? false,
                hasNativeForest: input.ruralDetails.hasNativeForest ?? false,
                forestedAreaHectares:
                  input.ruralDetails.forestedAreaHectares ?? null,
                forestryPriority: input.ruralDetails.forestryPriority ?? false,
                improvementsNotes: input.ruralDetails.improvementsNotes ?? null,
                soilNotes: input.ruralDetails.soilNotes ?? null,
                infrastructureNotes:
                  input.ruralDetails.infrastructureNotes ?? null,
              },
            }
          : undefined,
    },
  });

  const created = await getPropertyById(property.id);
  if (!created) throw new Error("No se pudo recuperar la propiedad creada");
  return created;
}
