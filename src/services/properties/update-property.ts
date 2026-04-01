import { prisma } from "@/lib/db/prisma";
import type { UpdatePropertyInput } from "@/lib/validations/property";
import type { Property } from "@/types/property";
import { getPropertyById } from "./get-property-by-id";

export async function updateProperty(input: UpdatePropertyInput): Promise<Property> {
  const { id, urbanDetails, ruralDetails, segment, ...coreFields } = input;

  // Check if segment is changing — if so, delete old detail record
  const existing = await prisma.property.findUniqueOrThrow({
    where: { id },
    select: { segment: true },
  });

  const newSegment = segment ?? existing.segment;
  const segmentChanged = segment !== undefined && segment !== existing.segment;

  await prisma.$transaction(async (tx) => {
    // Update core property fields
    await tx.property.update({
      where: { id },
      data: {
        ...coreFields,
        ...(segment ? { segment } : {}),
      },
    });

    // Handle urban details
    if (newSegment === "URBAN") {
      if (segmentChanged) {
        await tx.propertyRuralDetails.deleteMany({ where: { propertyId: id } });
      }
      if (urbanDetails) {
        await tx.propertyUrbanDetails.upsert({
          where: { propertyId: id },
          create: { propertyId: id, ...urbanDetails },
          update: { ...urbanDetails },
        });
      }
    }

    // Handle rural details
    if (newSegment === "RURAL") {
      if (segmentChanged) {
        await tx.propertyUrbanDetails.deleteMany({ where: { propertyId: id } });
      }
      if (ruralDetails) {
        await tx.propertyRuralDetails.upsert({
          where: { propertyId: id },
          create: { propertyId: id, ...ruralDetails },
          update: { ...ruralDetails },
        });
      }
    }
  });

  const updated = await getPropertyById(id);
  if (!updated) throw new Error("No se pudo recuperar la propiedad actualizada");
  return updated;
}
