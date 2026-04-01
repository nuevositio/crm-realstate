"use server";

import { redirect } from "next/navigation";
import { requireAuthUser } from "@/lib/auth/get-user";
import { createPropertySchema, updatePropertySchema } from "@/lib/validations/property";
import { createProperty } from "@/services/properties/create-property";
import { updateProperty } from "@/services/properties/update-property";
import { prisma } from "@/lib/db/prisma";
import type { PublishStatus } from "@/types/property";
import type { CreatePropertyInput, UpdatePropertyInput } from "@/lib/validations/property";

// ---------------------------------------------------------------------------
// Create
// ---------------------------------------------------------------------------

export async function createPropertyAction(
  data: CreatePropertyInput
): Promise<{ error?: string }> {
  const user = await requireAuthUser();

  const parsed = createPropertySchema.safeParse(data);
  if (!parsed.success) {
    const firstError = parsed.error.errors[0];
    return { error: firstError?.message ?? "Datos inválidos" };
  }

  try {
    const property = await createProperty(parsed.data, user.id);
    redirect(`/dashboard/properties/${property.id}`);
  } catch (err) {
    const isRedirect =
      err instanceof Error && err.message.includes("NEXT_REDIRECT");
    if (isRedirect) throw err;
    console.error("createPropertyAction:", err);
    return { error: "Error al crear la propiedad. Intente nuevamente." };
  }
}

// ---------------------------------------------------------------------------
// Update
// ---------------------------------------------------------------------------

export async function updatePropertyAction(
  data: UpdatePropertyInput
): Promise<{ error?: string }> {
  await requireAuthUser();

  const parsed = updatePropertySchema.safeParse(data);
  if (!parsed.success) {
    const firstError = parsed.error.errors[0];
    return { error: firstError?.message ?? "Datos inválidos" };
  }

  try {
    const property = await updateProperty(parsed.data);
    redirect(`/dashboard/properties/${property.id}`);
  } catch (err) {
    const isRedirect =
      err instanceof Error && err.message.includes("NEXT_REDIRECT");
    if (isRedirect) throw err;
    console.error("updatePropertyAction:", err);
    return { error: "Error al actualizar la propiedad. Intente nuevamente." };
  }
}

// ---------------------------------------------------------------------------
// Change publish status
// ---------------------------------------------------------------------------

export async function changePropertyStatusAction(
  propertyId: string,
  status: PublishStatus
): Promise<{ error?: string }> {
  await requireAuthUser();

  try {
    await prisma.property.update({
      where: { id: propertyId },
      data: { publishStatus: status },
    });
    return {};
  } catch (err) {
    console.error("changePropertyStatusAction:", err);
    return { error: "Error al cambiar el estado." };
  }
}

