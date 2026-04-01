"use server";

import { createLeadSchema } from "@/lib/validations/lead";
import { createLead } from "@/services/leads/lead.service";

export interface CreateLeadResult {
  error?: string;
  success?: boolean;
}

/**
 * Public Server Action — no auth required.
 * Called from property inquiry forms and general contact form.
 */
export async function createLeadAction(
  raw: unknown
): Promise<CreateLeadResult> {
  const parsed = createLeadSchema.safeParse(raw);
  if (!parsed.success) {
    const first = parsed.error.errors[0];
    return { error: first?.message ?? "Datos inválidos" };
  }

  try {
    await createLead(parsed.data);
    return { success: true };
  } catch {
    return { error: "No se pudo registrar la consulta. Intentá nuevamente." };
  }
}
