import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLeadById } from "@/services/leads/lead.service";
import { getUsers } from "@/services/users/get-users";
import { LeadDetailCard } from "@/components/dashboard/lead-detail-card";
import { LeadStatusForm } from "@/components/dashboard/lead-status-form";
import { LeadAssignmentForm } from "@/components/dashboard/lead-assignment-form";
import { LeadNoteForm } from "@/components/dashboard/lead-note-form";
import { LeadNotesList } from "@/components/dashboard/lead-notes-list";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const lead = await getLeadById(id);
  return {
    title: lead ? `Lead: ${lead.fullName}` : "Lead no encontrado",
  };
}

export default async function LeadDetailPage({ params }: Props) {
  const { id } = await params;

  const [lead, agents] = await Promise.all([getLeadById(id), getUsers()]);

  if (!lead) notFound();

  const notes = (lead.notes ?? []).map((n) => ({
    id: n.id,
    content: n.content,
    createdAt: n.createdAt,
    author: n.author
      ? { id: n.author.id, fullName: n.author.fullName }
      : null,
  }));

  return (
    <div className="space-y-6">
      {/* Back link */}
      <div>
        <Link
          href="/dashboard/leads"
          className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
        >
          ← Volver a leads
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_300px]">
        {/* Main column */}
        <div className="space-y-6">
          <LeadDetailCard
            lead={{
              id: lead.id,
              fullName: lead.fullName,
              email: lead.email,
              phone: lead.phone,
              message: lead.message,
              status: lead.status as import("@/types/lead").LeadStatus,
              source: lead.source as import("@/types/lead").LeadSource,
              createdAt: lead.createdAt,
              updatedAt: lead.updatedAt,
              property: lead.property ?? null,
              assignedTo: lead.assignedTo ?? null,
            }}
          />

          {/* Notes */}
          <LeadNotesList notes={notes} />
          <LeadNoteForm leadId={lead.id} />
        </div>

        {/* Sidebar actions */}
        <div className="space-y-4 lg:sticky lg:top-6 lg:self-start">
          <LeadStatusForm
            leadId={lead.id}
            currentStatus={lead.status as import("@/types/lead").LeadStatus}
          />
          <LeadAssignmentForm
            leadId={lead.id}
            currentAgentId={lead.assignedToId}
            agents={agents}
          />
        </div>
      </div>
    </div>
  );
}

