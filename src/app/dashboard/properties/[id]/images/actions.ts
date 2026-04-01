"use server";

import { revalidatePath } from "next/cache";
import { requireAuthUser } from "@/lib/auth/get-user";
import { prisma } from "@/lib/db/prisma";
import {
  validateImageFile,
  MAX_IMAGES_PER_PROPERTY,
} from "@/lib/validations/upload";
import { uploadAndPersistPropertyImage } from "@/services/uploads/upload-property-image";
import { deletePropertyImageById } from "@/services/uploads/delete-property-image";
import { setPrimaryPropertyImage } from "@/services/uploads/set-primary-property-image";
import {
  reorderPropertyImages,
  type ImageOrderUpdate,
} from "@/services/uploads/reorder-property-images";

// ---------------------------------------------------------------------------
// Upload images
// ---------------------------------------------------------------------------

export async function uploadPropertyImagesAction(
  propertyId: string,
  formData: FormData
): Promise<{ error?: string; count?: number }> {
  await requireAuthUser();

  const files = formData.getAll("files") as File[];

  if (!files.length) return { error: "No se seleccionaron archivos." };

  // Server-side validation
  for (const file of files) {
    const err = validateImageFile(file);
    if (err) return { error: err };
  }

  // Check total count
  const existing = await prisma.propertyImage.count({
    where: { propertyId },
  });
  if (existing + files.length > MAX_IMAGES_PER_PROPERTY) {
    return {
      error: `Límite de ${MAX_IMAGES_PER_PROPERTY} imágenes por propiedad. Actualmente hay ${existing}.`,
    };
  }

  let uploaded = 0;
  for (const file of files) {
    await uploadAndPersistPropertyImage(file, propertyId);
    uploaded++;
  }

  revalidatePath(`/dashboard/properties/${propertyId}`);
  return { count: uploaded };
}

// ---------------------------------------------------------------------------
// Delete image
// ---------------------------------------------------------------------------

export async function deletePropertyImageAction(
  imageId: string,
  propertyId: string
): Promise<{ error?: string }> {
  await requireAuthUser();

  // Verify image belongs to this property
  const image = await prisma.propertyImage.findFirst({
    where: { id: imageId, propertyId },
  });
  if (!image) return { error: "Imagen no encontrada." };

  try {
    await deletePropertyImageById(imageId);
    revalidatePath(`/dashboard/properties/${propertyId}`);
    return {};
  } catch {
    return { error: "Error al eliminar la imagen. Intente nuevamente." };
  }
}

// ---------------------------------------------------------------------------
// Set primary image
// ---------------------------------------------------------------------------

export async function setPrimaryPropertyImageAction(
  imageId: string,
  propertyId: string
): Promise<{ error?: string }> {
  await requireAuthUser();

  const image = await prisma.propertyImage.findFirst({
    where: { id: imageId, propertyId },
  });
  if (!image) return { error: "Imagen no encontrada." };

  try {
    await setPrimaryPropertyImage(imageId, propertyId);
    revalidatePath(`/dashboard/properties/${propertyId}`);
    return {};
  } catch {
    return { error: "Error al actualizar la imagen principal. Intente nuevamente." };
  }
}

// ---------------------------------------------------------------------------
// Reorder images
// ---------------------------------------------------------------------------

export async function reorderPropertyImagesAction(
  propertyId: string,
  updates: ImageOrderUpdate[]
): Promise<{ error?: string }> {
  await requireAuthUser();

  // Verify all images belong to this property
  const ids = updates.map((u) => u.id);
  const count = await prisma.propertyImage.count({
    where: { id: { in: ids }, propertyId },
  });
  if (count !== ids.length) {
    return { error: "Una o más imágenes no pertenecen a esta propiedad." };
  }

  try {
    await reorderPropertyImages(updates);
    revalidatePath(`/dashboard/properties/${propertyId}`);
    return {};
  } catch {
    return { error: "Error al reordenar las imágenes. Intente nuevamente." };
  }
}
