import { prisma } from "@/lib/db/prisma";
import type { PropertyImage } from "@/types/property";

export async function getPropertyImages(
  propertyId: string
): Promise<PropertyImage[]> {
  const rows = await prisma.propertyImage.findMany({
    where: { propertyId },
    orderBy: { sortOrder: "asc" },
  });

  return rows.map((row) => ({
    id: row.id,
    propertyId: row.propertyId,
    url: row.url,
    storagePath: row.storagePath,
    altText: row.altText,
    isCover: row.isCover,
    sortOrder: row.sortOrder,
    createdAt: row.createdAt,
  }));
}
