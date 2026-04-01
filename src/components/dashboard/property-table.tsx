import Link from "next/link";
import type { PropertyCard, PublishStatus } from "@/types/property";
import { PublishStatusBadge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/utils/format-price";

const SEGMENT_LABEL: Record<string, string> = {
  URBAN: "Urbana",
  RURAL: "Rural",
};

const OPERATION_LABEL: Record<string, string> = {
  SALE: "Venta",
  RENT: "Alquiler",
};

interface PropertyTableProps {
  properties: PropertyCard[];
}

export function PropertyTable({ properties }: PropertyTableProps) {
  if (properties.length === 0) {
    return (
      <div className="rounded-lg border border-dashed p-12 text-center">
        <p className="text-sm text-gray-500">No hay propiedades para mostrar.</p>
        <Link
          href="/dashboard/properties/new"
          className="mt-2 inline-block text-sm text-blue-600 hover:underline"
        >
          Crear primera propiedad →
        </Link>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border shadow-sm">
      <table className="min-w-full divide-y divide-gray-200 bg-white text-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left font-medium text-gray-600">Código</th>
            <th className="px-4 py-3 text-left font-medium text-gray-600">Título</th>
            <th className="px-4 py-3 text-left font-medium text-gray-600">Segmento</th>
            <th className="px-4 py-3 text-left font-medium text-gray-600">Operación</th>
            <th className="px-4 py-3 text-left font-medium text-gray-600">Ubicación</th>
            <th className="px-4 py-3 text-left font-medium text-gray-600">Precio</th>
            <th className="px-4 py-3 text-left font-medium text-gray-600">Estado</th>
            <th className="px-4 py-3" />
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {properties.map((p) => (
            <tr key={p.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-4 py-3 font-mono text-xs text-gray-500">{p.code}</td>
              <td className="px-4 py-3 max-w-xs">
                <span className="font-medium text-gray-900 truncate block">{p.title}</span>
                {p.urbanDetails && (
                  <span className="text-xs text-gray-400">
                    {p.urbanDetails.bedrooms ?? "-"} dorm ·{" "}
                    {p.urbanDetails.areaBuiltM2 ? `${p.urbanDetails.areaBuiltM2}m²` : "-"}
                  </span>
                )}
                {p.ruralDetails && (
                  <span className="text-xs text-gray-400">
                    {p.ruralDetails.areaHectares} ha
                  </span>
                )}
              </td>
              <td className="px-4 py-3 text-gray-600">
                {SEGMENT_LABEL[p.segment] ?? p.segment}
              </td>
              <td className="px-4 py-3 text-gray-600">
                {OPERATION_LABEL[p.operationType] ?? p.operationType}
              </td>
              <td className="px-4 py-3 text-gray-600">
                {p.locality}, {p.department}
              </td>
              <td className="px-4 py-3 text-gray-700">
                {p.priceOnRequest
                  ? "A consultar"
                  : p.price
                  ? formatPrice(p.price, p.currency)
                  : "-"}
              </td>
              <td className="px-4 py-3">
                <PublishStatusBadge status={p.publishStatus as PublishStatus} />
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <Link
                    href={`/dashboard/properties/${p.id}`}
                    className="text-xs text-blue-600 hover:underline"
                  >
                    Ver
                  </Link>
                  <Link
                    href={`/dashboard/properties/${p.id}/edit`}
                    className="text-xs text-gray-500 hover:underline"
                  >
                    Editar
                  </Link>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
