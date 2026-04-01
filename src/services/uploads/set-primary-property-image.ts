import { prisma } from "@/lib/db/prisma";

export async function setPrimaryPropertyImage(
  imageId: string,
  propertyId: string
): Promise<void> {
  await prisma.$transaction([
    prisma.propertyImage.updateMany({
      where: { propertyId, isCover: true },
      data: { isCover: false },
    }),
    prisma.propertyImage.update({
      where: { id: imageId },
      data: { isCover: true },
    }),
  ]);
}
