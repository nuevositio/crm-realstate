"use server";

import { revalidatePath } from "next/cache";
import { requireAuthUser } from "@/lib/auth/get-user";
import {
  updateLeadStatusSchema,
  assignLeadAgentSchema,
  createLeadNoteSchema,
} from "@/lib/validations/lead";
import {
  updateLeadStatus,
  assignLeadAgent,
  createLeadNote,
  getLeadById,
} from "@/services/leads/lead.service";

// ---------------------------------------------------------------------------
// Update lead status
// ---------------------------------------------------------------------------

export async function updateLeadStatusAction(
  leadId: string,
  status: string
): Promise<{ error?: string }> {
  await requireAuthUser();

  const parsed = updateLeadStatusSchema.safeParse({ id: leadId, status });
  if (!parsed.success) {
    return { error: parsed.error.errors[0]?.message ?? "Estado inválido" };
  }

  try {
    await updateLeadStatus(parsed.data);
    revalidatePath(`/dashboard/leads/${leadId}`);
    revalidatePath("/dashboard/leads");
    return {};
  } catch {
    return { error: "Error al actualizar el estado. Intentá nuevamente." };
  }
}

// ---------------------------------------------------------------------------
// Assign lead to agent
// ---------------------------------------------------------------------------

export async function assignLeadAgentAction(
  leadId: string,
  agentId: string | null
): Promise<{ error?: string }> {
  await requireAuthUser();

  const parsed = assignLeadAgentSchema.safeParse({ id: leadId, agentId });
  if (!parsed.success) {
    return { error: parsed.error.errors[0]?.message ?? "Datos inválidos" };
  }

  try {
    await assignLeadAgent(parsed.data);
    revalidatePath(`/dashboard/leads/${leadId}`);
    revalidatePath("/dashboard/leads");
    return {};
  } catch {
    return { error: "Error al asignar el agente. Intentá nuevamente." };
  }
}

// ---------------------------------------------------------------------------
// Add internal note
// ---------------------------------------------------------------------------

export async function addLeadNoteAction(
  leadId: string,
  content: string
): Promise<{ error?: string }> {
  const user = await requireAuthUser();

  const parsed = createLeadNoteSchema.safeParse({ leadId, content });
  if (!parsed.success) {
    return { error: parsed.error.errors[0]?.message ?? "Nota inválida" };
  }

  // Verify lead exists
  const lead = await getLeadById(leadId);
  if (!lead) return { error: "Lead no encontrado." };

  try {
    await createLeadNote(parsed.data, user.id);
    revalidatePath(`/dashboard/leads/${leadId}`);
    return {};
  } catch {
    return { error: "Error al guardar la nota. Intentá nuevamente." };
  }
}
