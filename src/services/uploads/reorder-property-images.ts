import { prisma } from "@/lib/db/prisma";

export interface ImageOrderUpdate {
  id: string;
  sortOrder: number;
}

export async function reorderPropertyImages(
  updates: ImageOrderUpdate[]
): Promise<void> {
  await prisma.$transaction(
    updates.map(({ id, sortOrder }) =>
      prisma.propertyImage.update({
        where: { id },
        data: { sortOrder },
      })
    )
  );
}
