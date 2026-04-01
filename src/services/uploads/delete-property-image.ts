import { prisma } from "@/lib/db/prisma";
import { deletePropertyImage as deleteFromStorage } from "./image.service";

export async function deletePropertyImageById(imageId: string): Promise<void> {
  const image = await prisma.propertyImage.findUnique({
    where: { id: imageId },
  });

  if (!image) throw new Error("Imagen no encontrada");

  // Delete from storage first (reversible via DB restore if needed)
  await deleteFromStorage(image.storagePath);

  // Delete from DB
  await prisma.propertyImage.delete({ where: { id: imageId } });

  // If the deleted image was the cover, promote the next one by sortOrder
  if (image.isCover) {
    const next = await prisma.propertyImage.findFirst({
      where: { propertyId: image.propertyId },
      orderBy: { sortOrder: "asc" },
    });
    if (next) {
      await prisma.propertyImage.update({
        where: { id: next.id },
        data: { isCover: true },
      });
    }
  }
}
