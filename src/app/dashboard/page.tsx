import type { Metadata } from "next";
import Link from "next/link";
import { getProperties } from "@/services/properties/get-properties";
import { getLeads } from "@/services/leads/lead.service";
import { LeadStatusBadge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Dashboard",
};

function StatCard({
  label,
  value,
  href,
}: {
  label: string;
  value: number;
  href?: string;
}) {
  const inner = (
    <div className="rounded-xl border border-gray-200 bg-white p-5 hover:shadow-sm transition-shadow">
      <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
        {label}
      </p>
      <p className="mt-2 text-3xl font-bold text-gray-900">{value}</p>
    </div>
  );

  return href ? <Link href={href}>{inner}</Link> : inner;
}

export default async function DashboardPage() {
  const [
    { total: totalProperties },
    { total: publishedCount },
    { total: totalLeads },
    { total: newLeadsCount },
    { items: recentLeads },
  ] = await Promise.all([
    getProperties({ pageSize: 1 }),
    getProperties({ publishStatus: "PUBLISHED", pageSize: 1 }),
    getLeads({ pageSize: 1 }),
    getLeads({ status: "NEW", pageSize: 1 }),
    getLeads({ pageSize: 6 }),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">Dashboard</h1>
        <p className="mt-0.5 text-sm text-gray-500">Resumen de actividad</p>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard
          label="Total propiedades"
          value={totalProperties}
          href="/dashboard/properties"
        />
        <StatCard
          label="Propiedades publicadas"
          value={publishedCount}
          href="/dashboard/properties"
        />
        <StatCard
          label="Total leads"
          value={totalLeads}
          href="/dashboard/leads"
        />
        <StatCard
          label="Leads nuevos"
          value={newLeadsCount}
          href="/dashboard/leads?status=NEW"
        />
      </div>

      {/* Recent leads */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-gray-700">
            Leads recientes
          </h2>
          <Link
            href="/dashboard/leads"
            className="text-xs text-gray-500 hover:text-gray-800 underline underline-offset-2"
          >
            Ver todos
          </Link>
        </div>

        {recentLeads.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-300 bg-white p-8 text-center">
            <p className="text-sm text-gray-400">No hay leads registrados todavía.</p>
            <p className="mt-1 text-xs text-gray-400">
              Los leads llegarán cuando los visitantes del portal público completen el formulario de contacto.
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
            <table className="min-w-full divide-y divide-gray-100 text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Nombre
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Estado
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Fecha
                  </th>
                  <th className="relative px-4 py-3">
                    <span className="sr-only">Ver</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-medium text-gray-900">
                      {lead.fullName}
                    </td>
                    <td className="px-4 py-3 text-gray-600">{lead.email}</td>
                    <td className="px-4 py-3">
                      <LeadStatusBadge
                        status={lead.status as import("@/types/lead").LeadStatus}
                      />
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-400">
                      {new Date(lead.createdAt).toLocaleDateString("es-UY", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        href={`/dashboard/leads/${lead.id}`}
                        className="text-xs text-gray-500 hover:text-gray-900 underline underline-offset-2"
                      >
                        Ver
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

