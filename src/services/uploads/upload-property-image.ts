import { prisma } from "@/lib/db/prisma";
import {
  uploadPropertyImage as uploadToStorage,
  deletePropertyImage as deleteFromStorage,
} from "./image.service";
import type { PropertyImage } from "@/types/property";

export async function uploadAndPersistPropertyImage(
  file: File,
  propertyId: string
): Promise<PropertyImage> {
  // Upload to Supabase Storage first
  const { url, storagePath } = await uploadToStorage(file, propertyId);

  // Determine order and whether this is the first (cover) image
  const aggregate = await prisma.propertyImage.aggregate({
    where: { propertyId },
    _max: { sortOrder: true },
  });
  const maxOrder = aggregate._max.sortOrder;
  const isFirst = maxOrder === null;
  const sortOrder = isFirst ? 0 : maxOrder + 1;

  // Persist metadata in DB; rollback storage on failure
  let row;
  try {
    row = await prisma.propertyImage.create({
      data: {
        propertyId,
        url,
        storagePath,
        isCover: isFirst,
        sortOrder,
      },
    });
  } catch (err) {
    // Best-effort rollback
    await deleteFromStorage(storagePath).catch(() => null);
    throw err;
  }

  return {
    id: row.id,
    propertyId: row.propertyId,
    url: row.url,
    storagePath: row.storagePath,
    altText: row.altText,
    isCover: row.isCover,
    sortOrder: row.sortOrder,
    createdAt: row.createdAt,
  };
}
