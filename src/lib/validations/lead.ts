import { z } from "zod";

// ---------------------------------------------------------------------------
// Public: create lead from property page or general contact form
// ---------------------------------------------------------------------------

export const createLeadSchema = z.object({
  fullName: z
    .string()
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(150),
  email: z.string().email("El correo no es válido"),
  phone: z
    .string()
    .regex(/^\+?[\d\s\-().]{6,20}$/, "Teléfono no válido")
    .optional()
    .nullable(),
  message: z.string().max(2000).optional().nullable(),
  propertyId: z.string().cuid().optional().nullable(),
  source: z
    .enum([
      "WEB_PROPERTY_FORM",
      "WEB_CONTACT_FORM",
      "PHONE",
      "WHATSAPP",
      "EMAIL",
      "MANUAL",
    ])
    .default("WEB_PROPERTY_FORM"),
});

// ---------------------------------------------------------------------------
// Dashboard: update status
// ---------------------------------------------------------------------------

export const updateLeadStatusSchema = z.object({
  id: z.string().cuid(),
  status: z.enum([
    "NEW",
    "CONTACTED",
    "VISIT_SCHEDULED",
    "INTERESTED",
    "CLOSED",
    "DISCARDED",
  ]),
});

// ---------------------------------------------------------------------------
// Dashboard: assign agent
// ---------------------------------------------------------------------------

export const assignLeadAgentSchema = z.object({
  id: z.string().cuid(),
  // null = unassign
  agentId: z.string().cuid().nullable(),
});

// ---------------------------------------------------------------------------
// Dashboard: add internal note
// ---------------------------------------------------------------------------

export const createLeadNoteSchema = z.object({
  leadId: z.string().cuid(),
  content: z
    .string()
    .min(1, "La nota no puede estar vacía")
    .max(2000, "La nota no puede superar los 2000 caracteres"),
});

export type CreateLeadInput = z.infer<typeof createLeadSchema>;
export type UpdateLeadStatusInput = z.infer<typeof updateLeadStatusSchema>;
export type AssignLeadAgentInput = z.infer<typeof assignLeadAgentSchema>;
export type CreateLeadNoteInput = z.infer<typeof createLeadNoteSchema>;
