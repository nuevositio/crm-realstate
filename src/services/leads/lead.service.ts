import { prisma } from "@/lib/db/prisma";
import type {
  CreateLeadInput,
  UpdateLeadStatusInput,
  AssignLeadAgentInput,
  CreateLeadNoteInput,
} from "@/lib/validations/lead";
import type { LeadStatus, LeadSource } from "@/types/lead";

// ---------------------------------------------------------------------------
// Queries
// ---------------------------------------------------------------------------

export interface LeadFilters {
  status?: LeadStatus;
  source?: LeadSource;
  assignedToId?: string;
  propertyId?: string;
  page?: number;
  pageSize?: number;
}

export async function getLeads(filters: LeadFilters = {}) {
  const {
    status,
    source,
    assignedToId,
    propertyId,
    page = 1,
    pageSize = 20,
  } = filters;

  const where = {
    ...(status && { status }),
    ...(source && { source }),
    ...(assignedToId && { assignedToId }),
    ...(propertyId && { propertyId }),
  };

  const [items, total] = await Promise.all([
    prisma.lead.findMany({
      where,
      skip: (page - 1) * pageSize,
      take: pageSize,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        fullName: true,
        email: true,
        phone: true,
        status: true,
        source: true,
        propertyId: true,
        assignedToId: true,
        createdAt: true,
        property: {
          select: { id: true, title: true, slug: true, code: true },
        },
        assignedTo: {
          select: { id: true, fullName: true, email: true, role: true, avatarUrl: true },
        },
      },
    }),
    prisma.lead.count({ where }),
  ]);

  return { items, total, page, pageSize };
}

export async function getLeadById(id: string) {
  return prisma.lead.findUnique({
    where: { id },
    include: {
      property: {
        select: { id: true, title: true, slug: true, code: true },
      },
      assignedTo: {
        select: { id: true, fullName: true, email: true, avatarUrl: true, role: true },
      },
      notes: {
        orderBy: { createdAt: "asc" },
        include: {
          author: {
            select: { id: true, fullName: true, avatarUrl: true, role: true, email: true },
          },
        },
      },
    },
  });
}

// ---------------------------------------------------------------------------
// Mutations
// ---------------------------------------------------------------------------

export async function createLead(data: CreateLeadInput) {
  return prisma.lead.create({ data });
}

export async function updateLeadStatus(data: UpdateLeadStatusInput) {
  return prisma.lead.update({
    where: { id: data.id },
    data: { status: data.status },
  });
}

export async function assignLeadAgent(data: AssignLeadAgentInput) {
  return prisma.lead.update({
    where: { id: data.id },
    data: { assignedToId: data.agentId },
  });
}

export async function createLeadNote(
  data: CreateLeadNoteInput,
  authorId: string
) {
  return prisma.leadNote.create({
    data: {
      leadId: data.leadId,
      authorId,
      content: data.content,
    },
    include: {
      author: {
        select: { id: true, fullName: true, avatarUrl: true, role: true, email: true },
      },
    },
  });
}

export async function deleteLeadNote(noteId: string) {
  return prisma.leadNote.delete({ where: { id: noteId } });
}
