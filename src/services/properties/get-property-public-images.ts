import { prisma } from "@/lib/db/prisma";
import type { PublicImage } from "@/types/public-property";

/**
 * Returns public-safe images for a property.
 * Does NOT expose storagePath.
 * Use only for PUBLISHED properties (caller must enforce this).
 */
export async function getPropertyPublicImages(
  propertyId: string
): Promise<PublicImage[]> {
  const rows = await prisma.propertyImage.findMany({
    where: { propertyId },
    orderBy: { sortOrder: "asc" },
    select: {
      id: true,
      url: true,
      altText: true,
      isCover: true,
      sortOrder: true,
    },
  });

  return rows;
}
