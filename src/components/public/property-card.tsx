import Link from "next/link";
import Image from "next/image";
import { formatPrice, formatArea } from "@/lib/utils/format-price";
import {
  PROPERTY_TYPE_LABELS,
  OPERATION_TYPE_LABELS,
} from "@/lib/utils/property-labels";
import type { PublicPropertyCard } from "@/types/public-property";

interface Props {
  property: PublicPropertyCard;
}

export function PropertyCard({ property }: Props) {
  const {
    slug,
    title,
    segment,
    propertyType,
    operationType,
    department,
    locality,
    price,
    currency,
    priceOnRequest,
    coverImage,
    urbanDetails: u,
    ruralDetails: r,
    featured,
  } = property;

  return (
    <Link
      href={`/propiedades/${slug}`}
      className="group flex flex-col rounded-xl border border-neutral-200 bg-white shadow-sm hover:shadow-md transition-shadow overflow-hidden"
    >
      {/* Image */}
      <div className="relative aspect-video bg-neutral-100 overflow-hidden">
        {coverImage ? (
          <Image
            src={coverImage.url}
            alt={coverImage.altText ?? title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <svg
              className="h-10 w-10 text-neutral-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3 20.25h18v-15a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 5.25v15z"
              />
            </svg>
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-2 left-2 flex gap-1.5">
          <span
            className={[
              "rounded-full px-2 py-0.5 text-xs font-medium",
              operationType === "SALE"
                ? "bg-neutral-900 text-white"
                : "bg-purple-600 text-white",
            ].join(" ")}
          >
            {OPERATION_TYPE_LABELS[operationType]}
          </span>
          {featured && (
            <span className="rounded-full bg-amber-500 px-2 py-0.5 text-xs font-medium text-white">
              Destacada
            </span>
          )}
        </div>

        {/* Segment */}
        <div className="absolute top-2 right-2">
          <span
            className={[
              "rounded-full px-2 py-0.5 text-xs font-medium",
              segment === "URBAN"
                ? "bg-blue-600 text-white"
                : "bg-green-700 text-white",
            ].join(" ")}
          >
            {segment === "URBAN" ? "Urbano" : "Rural"}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div>
          <p className="text-xs text-neutral-400">
            {PROPERTY_TYPE_LABELS[propertyType]}
          </p>
          <h3 className="mt-0.5 text-sm font-semibold text-neutral-900 line-clamp-2 group-hover:text-neutral-700 transition-colors">
            {title}
          </h3>
          <p className="mt-1 text-xs text-neutral-500">
            {locality}, {department}
          </p>
        </div>

        {/* Quick stats */}
        {(u || r) && (
          <div className="flex flex-wrap gap-3 text-xs text-neutral-500 border-t border-neutral-100 pt-2 mt-auto">
            {u && (
              <>
                {u.bedrooms != null && (
                  <span>{u.bedrooms} dorm.</span>
                )}
                {u.bathrooms != null && (
                  <span>{u.bathrooms} baños</span>
                )}
                {u.areaBuiltM2 != null && (
                  <span>{formatArea(u.areaBuiltM2, "m2")}</span>
                )}
              </>
            )}
            {r && (
              <span>{formatArea(r.areaHectares, "ha")}</span>
            )}
          </div>
        )}

        {/* Price */}
        <p className="mt-auto text-base font-bold text-neutral-900">
          {formatPrice(price, currency, priceOnRequest)}
        </p>
      </div>
    </Link>
  );
}
