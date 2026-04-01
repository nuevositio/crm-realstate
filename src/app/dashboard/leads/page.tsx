import type { Metadata } from "next";
import Link from "next/link";
import { getLeads } from "@/services/leads/lead.service";
import { getUsers } from "@/services/users/get-users";
import { LeadTable } from "@/components/dashboard/lead-table";
import type { LeadStatus, LeadSource } from "@/types/lead";

export const metadata: Metadata = {
  title: "Leads",
};

const STATUS_OPTIONS: { value: LeadStatus; label: string }[] = [
  { value: "NEW", label: "Nuevo" },
  { value: "CONTACTED", label: "Contactado" },
  { value: "VISIT_SCHEDULED", label: "Visita programada" },
  { value: "INTERESTED", label: "Interesado" },
  { value: "CLOSED", label: "Cerrado" },
  { value: "DISCARDED", label: "Descartado" },
];

const SOURCE_OPTIONS: { value: LeadSource; label: string }[] = [
  { value: "WEB_PROPERTY_FORM", label: "Formulario propiedad" },
  { value: "WEB_CONTACT_FORM", label: "Formulario contacto" },
  { value: "PHONE", label: "Teléfono" },
  { value: "WHATSAPP", label: "WhatsApp" },
  { value: "EMAIL", label: "Email" },
  { value: "MANUAL", label: "Manual" },
];

interface Props {
  searchParams: Promise<{
    status?: string;
    source?: string;
    agentId?: string;
    page?: string;
  }>;
}

export default async function DashboardLeadsPage({ searchParams }: Props) {
  const params = await searchParams;
  const page = Number(params.page ?? "1") || 1;

  const filters = {
    status: params.status as LeadStatus | undefined,
    source: params.source as LeadSource | undefined,
    assignedToId: params.agentId ?? undefined,
    page,
    pageSize: 25,
  };

  const [{ items, total, pageSize }, agents] = await Promise.all([
    getLeads(filters),
    getUsers(),
  ]);

  const totalPages = Math.ceil(total / pageSize);

  function buildUrl(overrides: Record<string, string | undefined>) {
    const merged = {
      ...(filters.status && { status: filters.status }),
      ...(filters.source && { source: filters.source }),
      ...(filters.assignedToId && { agentId: filters.assignedToId }),
      page: String(page),
      ...overrides,
    };
    const qs = Object.entries(merged)
      .filter(([, v]) => v !== undefined && v !== "")
      .map(([k, v]) => `${k}=${encodeURIComponent(v!)}`)
      .join("&");
    return `/dashboard/leads${qs ? `?${qs}` : ""}`;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Leads</h1>
          <p className="mt-1 text-sm text-gray-500">
            {total} lead{total !== 1 ? "s" : ""} en total
          </p>
        </div>
      </div>

      {/* Filters */}
      <form method="GET" action="/dashboard/leads" className="flex flex-wrap gap-3">
        {/* Status filter */}
        <select
          name="status"
          defaultValue={params.status ?? ""}
          className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
        >
          <option value="">Todos los estados</option>
          {STATUS_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>

        {/* Source filter */}
        <select
          name="source"
          defaultValue={params.source ?? ""}
          className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
        >
          <option value="">Todos los orígenes</option>
          {SOURCE_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>

        {/* Agent filter */}
        <select
          name="agentId"
          defaultValue={params.agentId ?? ""}
          className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
        >
          <option value="">Todos los agentes</option>
          <option value="unassigned">Sin asignar</option>
          {agents.map((a) => (
            <option key={a.id} value={a.id}>
              {a.fullName}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 transition-colors"
        >
          Filtrar
        </button>

        {(params.status || params.source || params.agentId) && (
          <Link
            href="/dashboard/leads"
            className="rounded-md border border-gray-300 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
          >
            Limpiar
          </Link>
        )}
      </form>

      {/* Table */}
      <LeadTable leads={items} />

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>
            Página {page} de {totalPages}
          </span>
          <div className="flex gap-2">
            {page > 1 && (
              <Link
                href={buildUrl({ page: String(page - 1) })}
                className="rounded-md border border-gray-300 px-3 py-1.5 hover:bg-gray-50 transition-colors"
              >
                Anterior
              </Link>
            )}
            {page < totalPages && (
              <Link
                href={buildUrl({ page: String(page + 1) })}
                className="rounded-md border border-gray-300 px-3 py-1.5 hover:bg-gray-50 transition-colors"
              >
                Siguiente
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

