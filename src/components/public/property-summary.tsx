import Link from "next/link";
import { formatPrice, formatArea } from "@/lib/utils/format-price";
import {
  PROPERTY_TYPE_LABELS,
  OPERATION_TYPE_LABELS,
  SEGMENT_LABELS,
} from "@/lib/utils/property-labels";
import type { PublicPropertyDetail } from "@/types/public-property";

interface Props {
  property: PublicPropertyDetail;
}

export function PropertySummary({ property }: Props) {
  const {
    title,
    code,
    segment,
    propertyType,
    operationType,
    department,
    locality,
    neighborhood,
    addressText,
    price,
    currency,
    priceOnRequest,
    featured,
    urbanDetails: u,
    ruralDetails: r,
  } = property;

  return (
    <div className="space-y-4">
      {/* Badges */}
      <div className="flex flex-wrap gap-2">
        <span
          className={[
            "rounded-full px-3 py-1 text-xs font-medium",
            operationType === "SALE"
              ? "bg-neutral-900 text-white"
              : "bg-purple-600 text-white",
          ].join(" ")}
        >
          {OPERATION_TYPE_LABELS[operationType]}
        </span>
        <span
          className={[
            "rounded-full px-3 py-1 text-xs font-medium",
            segment === "URBAN"
              ? "bg-blue-100 text-blue-700"
              : "bg-green-100 text-green-700",
          ].join(" ")}
        >
          {SEGMENT_LABELS[segment]}
        </span>
        <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-600">
          {PROPERTY_TYPE_LABELS[propertyType]}
        </span>
        {featured && (
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700">
            Destacada
          </span>
        )}
      </div>

      {/* Title + location */}
      <div>
        <h1 className="text-2xl font-bold text-neutral-900 sm:text-3xl">
          {title}
        </h1>
        <p className="mt-1.5 text-sm text-neutral-500">
          {addressText ? `${addressText}, ` : ""}
          {neighborhood ? `${neighborhood}, ` : ""}
          {locality}, {department}
        </p>
        <p className="mt-0.5 text-xs font-mono text-neutral-400">{code}</p>
      </div>

      {/* Price */}
      <div className="rounded-xl bg-neutral-50 border border-neutral-200 p-4">
        <p className="text-xs text-neutral-500 mb-1">Precio</p>
        <p className="text-2xl font-bold text-neutral-900">
          {formatPrice(price, currency, priceOnRequest)}
        </p>
        {operationType === "RENT" && price && (
          <p className="text-xs text-neutral-400 mt-0.5">por mes</p>
        )}
      </div>

      {/* Quick stats */}
      {(u || r) && (
        <div className="flex flex-wrap gap-4 rounded-xl border border-neutral-200 bg-white p-4 text-sm">
          {u && (
            <>
              {u.bedrooms != null && (
                <div>
                  <p className="text-xs text-neutral-400">Dormitorios</p>
                  <p className="font-semibold text-neutral-900">{u.bedrooms}</p>
                </div>
              )}
              {u.bathrooms != null && (
                <div>
                  <p className="text-xs text-neutral-400">Baños</p>
                  <p className="font-semibold text-neutral-900">{u.bathrooms}</p>
                </div>
              )}
              {u.garages != null && (
                <div>
                  <p className="text-xs text-neutral-400">Garajes</p>
                  <p className="font-semibold text-neutral-900">{u.garages}</p>
                </div>
              )}
              {u.areaBuiltM2 != null && (
                <div>
                  <p className="text-xs text-neutral-400">Área construida</p>
                  <p className="font-semibold text-neutral-900">
                    {formatArea(u.areaBuiltM2, "m2")}
                  </p>
                </div>
              )}
              {u.areaTotalM2 != null && (
                <div>
                  <p className="text-xs text-neutral-400">Área total</p>
                  <p className="font-semibold text-neutral-900">
                    {formatArea(u.areaTotalM2, "m2")}
                  </p>
                </div>
              )}
            </>
          )}
          {r && (
            <div>
              <p className="text-xs text-neutral-400">Superficie</p>
              <p className="font-semibold text-neutral-900">
                {formatArea(r.areaHectares, "ha")}
              </p>
            </div>
          )}
        </div>
      )}

      {/* CTA — placeholder for Stage 6 lead form */}
      <div className="rounded-xl border border-neutral-200 bg-white p-5 space-y-3">
        <p className="text-sm font-semibold text-neutral-900">
          ¿Te interesa esta propiedad?
        </p>
        <p className="text-sm text-neutral-500">
          Consultá con nuestros asesores. Sin compromiso.
        </p>
        {/* Stage 6: replace with <PropertyInquiryForm propertyId={property.id} /> */}
        <Link
          href={`/contacto?propertyId=${property.id}`}
          className="block w-full rounded-md bg-neutral-900 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-neutral-700"
        >
          Consultar ahora
        </Link>
      </div>
    </div>
  );
}
