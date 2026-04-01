import Link from "next/link";
import type { LeadStatus, LeadSource } from "@/types/lead";
import { LeadStatusBadge } from "./lead-status-badge";

const SOURCE_LABELS: Record<LeadSource, string> = {
  WEB_PROPERTY_FORM: "Formulario propiedad",
  WEB_CONTACT_FORM: "Formulario contacto",
  PHONE: "Teléfono",
  WHATSAPP: "WhatsApp",
  EMAIL: "Email",
  MANUAL: "Manual",
};

export interface LeadRow {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  status: LeadStatus;
  source: LeadSource;
  createdAt: Date;
  property: { id: string; title: string; slug: string; code: string } | null;
  assignedTo: { id: string; fullName: string; email: string } | null;
}

interface Props {
  leads: LeadRow[];
}

export function LeadTable({ leads }: Props) {
  if (leads.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-12 text-center">
        <p className="text-sm text-gray-400">No hay leads que coincidan con los filtros.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Nombre
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Contacto
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Propiedad
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Origen
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Estado
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Agente
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Fecha
              </th>
              <th className="relative px-4 py-3">
                <span className="sr-only">Acción</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 bg-white">
            {leads.map((lead) => (
              <tr key={lead.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3">
                  <span className="text-sm font-medium text-gray-900">
                    {lead.fullName}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="text-sm text-gray-700">{lead.email}</div>
                  {lead.phone && (
                    <div className="text-xs text-gray-400">{lead.phone}</div>
                  )}
                </td>
                <td className="px-4 py-3">
                  {lead.property ? (
                    <span className="text-sm text-gray-700">
                      {lead.property.code} — {lead.property.title}
                    </span>
                  ) : (
                    <span className="text-xs text-gray-400">—</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <span className="text-xs text-gray-600">
                    {SOURCE_LABELS[lead.source]}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <LeadStatusBadge status={lead.status} />
                </td>
                <td className="px-4 py-3">
                  {lead.assignedTo ? (
                    <span className="text-sm text-gray-700">
                      {lead.assignedTo.fullName}
                    </span>
                  ) : (
                    <span className="text-xs text-gray-400">Sin asignar</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <span className="text-xs text-gray-400">
                    {new Date(lead.createdAt).toLocaleDateString("es-UY", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <Link
                    href={`/dashboard/leads/${lead.id}`}
                    className="text-xs font-medium text-gray-700 hover:text-gray-900 underline underline-offset-2"
                  >
                    Ver
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
