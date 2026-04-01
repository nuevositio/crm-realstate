import { notFound } from "next/navigation";
import Link from "next/link";
import { getPropertyById } from "@/services/properties/get-property-by-id";
import { PublishStatusBadge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/utils/format-price";
import { PropertyImageGalleryManager } from "@/components/dashboard/property-image-gallery-manager";
import type { PublishStatus } from "@/types/property";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function PropertyDetailPage({ params }: Props) {
  const { id } = await params;
  const property = await getPropertyById(id);

  if (!property) notFound();

  const { urbanDetails: u, ruralDetails: r } = property;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-gray-400 mb-1">{property.code}</p>
          <h1 className="text-xl font-semibold text-gray-900">{property.title}</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {property.locality}, {property.department}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <PublishStatusBadge status={property.publishStatus as PublishStatus} />
          <Link
            href={`/dashboard/properties/${id}/edit`}
            className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Editar
          </Link>
        </div>
      </div>

      {/* General info */}
      <section className="rounded-lg border bg-white p-6 shadow-sm space-y-4">
        <h2 className="text-base font-semibold text-gray-900">Información general</h2>
        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3 text-sm">
          <div>
            <dt className="text-gray-500">Segmento</dt>
            <dd className="font-medium">{property.segment === "URBAN" ? "Urbana" : "Rural"}</dd>
          </div>
          <div>
            <dt className="text-gray-500">Operación</dt>
            <dd className="font-medium">{property.operationType === "SALE" ? "Venta" : "Alquiler"}</dd>
          </div>
          <div>
            <dt className="text-gray-500">Precio</dt>
            <dd className="font-medium">
              {property.priceOnRequest
                ? "A consultar"
                : property.price
                ? formatPrice(property.price, property.currency)
                : "-"}
            </dd>
          </div>
          {property.addressText && (
            <div className="col-span-2">
              <dt className="text-gray-500">Dirección</dt>
              <dd className="font-medium">{property.addressText}</dd>
            </div>
          )}
          {property.neighborhood && (
            <div>
              <dt className="text-gray-500">Barrio</dt>
              <dd className="font-medium">{property.neighborhood}</dd>
            </div>
          )}
        </dl>
        {property.description && (
          <div className="pt-2 border-t">
            <p className="text-sm text-gray-700 whitespace-pre-line">{property.description}</p>
          </div>
        )}
      </section>

      {/* Urban details */}
      {u && (
        <section className="rounded-lg border bg-white p-6 shadow-sm space-y-4">
          <h2 className="text-base font-semibold text-gray-900">Detalles urbanos</h2>
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4 text-sm">
            {u.bedrooms != null && (
              <div><dt className="text-gray-500">Dormitorios</dt><dd className="font-medium">{u.bedrooms}</dd></div>
            )}
            {u.bathrooms != null && (
              <div><dt className="text-gray-500">Baños</dt><dd className="font-medium">{u.bathrooms}</dd></div>
            )}
            {u.garages != null && (
              <div><dt className="text-gray-500">Garajes</dt><dd className="font-medium">{u.garages}</dd></div>
            )}
            {u.areaBuiltM2 != null && (
              <div><dt className="text-gray-500">Área construida</dt><dd className="font-medium">{u.areaBuiltM2} m²</dd></div>
            )}
            {u.areaTotalM2 != null && (
              <div><dt className="text-gray-500">Área total</dt><dd className="font-medium">{u.areaTotalM2} m²</dd></div>
            )}
            {u.floors != null && (
              <div><dt className="text-gray-500">Pisos</dt><dd className="font-medium">{u.floors}</dd></div>
            )}
            {u.age != null && (
              <div><dt className="text-gray-500">Antigüedad</dt><dd className="font-medium">{u.age} años</dd></div>
            )}
            {u.expenses != null && (
              <div>
                <dt className="text-gray-500">Gastos comunes</dt>
                <dd className="font-medium">{formatPrice(u.expenses, u.expensesCurrency ?? "UYU")}</dd>
              </div>
            )}
          </dl>
        </section>
      )}

      {/* Rural details */}
      {r && (
        <section className="rounded-lg border bg-white p-6 shadow-sm space-y-4">
          <h2 className="text-base font-semibold text-gray-900">Detalles rurales</h2>
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3 text-sm">
            <div><dt className="text-gray-500">Hectáreas</dt><dd className="font-medium">{r.areaHectares} ha</dd></div>
            {r.coneatIndex != null && (
              <div><dt className="text-gray-500">CONEAT</dt><dd className="font-medium">{r.coneatIndex}</dd></div>
            )}
            <div><dt className="text-gray-500">Uso principal</dt><dd className="font-medium">{r.primaryUse}</dd></div>
          </dl>
          {r.soilNotes && (
            <div className="pt-2 border-t">
              <p className="text-xs font-medium text-gray-500 mb-1">Notas de suelo</p>
              <p className="text-sm text-gray-700">{r.soilNotes}</p>
            </div>
          )}
        </section>
      )}

      <div className="flex justify-start">
        <Link href="/dashboard/properties" className="text-sm text-gray-500 hover:underline">
          ← Volver al listado
        </Link>
      </div>

      {/* Image gallery */}
      <PropertyImageGalleryManager
        propertyId={id}
        images={property.images ?? []}
      />
    </div>
  );
}
