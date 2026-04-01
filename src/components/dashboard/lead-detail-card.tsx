import Link from "next/link";
import type { LeadSource } from "@/types/lead";
import { LeadStatusBadge } from "./lead-status-badge";

const SOURCE_LABELS: Record<LeadSource, string> = {
  WEB_PROPERTY_FORM: "Formulario de propiedad",
  WEB_CONTACT_FORM: "Formulario de contacto",
  PHONE: "Teléfono",
  WHATSAPP: "WhatsApp",
  EMAIL: "Email",
  MANUAL: "Manual",
};

export interface LeadDetail {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  message: string | null;
  status: import("@/types/lead").LeadStatus;
  source: LeadSource;
  createdAt: Date;
  updatedAt: Date;
  property: { id: string; title: string; slug: string; code: string } | null;
  assignedTo: { id: string; fullName: string; email: string } | null;
}

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs font-medium text-gray-500 uppercase tracking-wide">
        {label}
      </dt>
      <dd className="mt-1 text-sm text-gray-900">{value}</dd>
    </div>
  );
}

export function LeadDetailCard({ lead }: { lead: LeadDetail }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6">
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">{lead.fullName}</h2>
          <p className="text-sm text-gray-500">{lead.email}</p>
        </div>
        <LeadStatusBadge status={lead.status} />
      </div>

      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {lead.phone && (
          <Field label="Teléfono" value={lead.phone} />
        )}
        <Field label="Origen" value={SOURCE_LABELS[lead.source]} />
        <Field
          label="Fecha de ingreso"
          value={new Date(lead.createdAt).toLocaleDateString("es-UY", {
            day: "2-digit",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}
        />
        {lead.property && (
          <Field
            label="Propiedad"
            value={
              <Link
                href={`/dashboard/properties/${lead.property.id}/edit`}
                className="underline underline-offset-2 hover:text-gray-700"
              >
                {lead.property.code} — {lead.property.title}
              </Link>
            }
          />
        )}
      </dl>

      {lead.message && (
        <div className="mt-6 pt-6 border-t border-gray-100">
          <dt className="mb-2 text-xs font-medium text-gray-500 uppercase tracking-wide">
            Mensaje
          </dt>
          <p className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">
            {lead.message}
          </p>
        </div>
      )}
    </div>
  );
}
