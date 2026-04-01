"use client";

import { useRouter, usePathname } from "next/navigation";
import {
  PROPERTY_TYPE_LABELS,
  OPERATION_TYPE_LABELS,
  SEGMENT_LABELS,
  URBAN_PROPERTY_TYPES,
  RURAL_PROPERTY_TYPES,
  URUGUAY_DEPARTMENTS,
} from "@/lib/utils/property-labels";
import type { PropertySegment, OperationType, PropertyType } from "@/types/public-property";

export interface PropertyFiltersProps {
  segment?: string;
  operationType?: string;
  propertyType?: string;
  department?: string;
}

export function PropertyFilters({
  segment,
  operationType,
  propertyType,
  department,
}: PropertyFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();

  function updateFilters(overrides: Record<string, string | undefined>) {
    const current: Record<string, string | undefined> = {
      segment,
      operationType,
      propertyType,
      department,
    };
    const next = { ...current, ...overrides };

    const params = new URLSearchParams();
    Object.entries(next).forEach(([k, v]) => {
      if (v) params.set(k, v);
    });

    router.push(`${pathname}?${params.toString()}`);
  }

  function handleSegmentChange(value: string) {
    // Clear propertyType when segment changes
    updateFilters({ segment: value || undefined, propertyType: undefined });
  }

  // Determine which property types to show based on segment filter
  const typeOptions =
    segment === "URBAN"
      ? URBAN_PROPERTY_TYPES
      : segment === "RURAL"
      ? RURAL_PROPERTY_TYPES
      : [...URBAN_PROPERTY_TYPES, ...RURAL_PROPERTY_TYPES];

  const hasFilters = Boolean(segment || operationType || propertyType || department);

  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-4">
      <div className="flex flex-wrap items-end gap-3">
        {/* Operation */}
        <div className="flex flex-col gap-1 min-w-[130px]">
          <label className="text-xs font-medium text-neutral-500">
            Operación
          </label>
          <select
            value={operationType ?? ""}
            onChange={(e) =>
              updateFilters({ operationType: e.target.value || undefined })
            }
            className="rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
          >
            <option value="">Todas</option>
            {(Object.entries(OPERATION_TYPE_LABELS) as [OperationType, string][]).map(
              ([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              )
            )}
          </select>
        </div>

        {/* Segment */}
        <div className="flex flex-col gap-1 min-w-[130px]">
          <label className="text-xs font-medium text-neutral-500">
            Segmento
          </label>
          <select
            value={segment ?? ""}
            onChange={(e) => handleSegmentChange(e.target.value)}
            className="rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
          >
            <option value="">Todos</option>
            {(Object.entries(SEGMENT_LABELS) as [PropertySegment, string][]).map(
              ([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              )
            )}
          </select>
        </div>

        {/* Property type */}
        <div className="flex flex-col gap-1 min-w-[180px]">
          <label className="text-xs font-medium text-neutral-500">
            Tipo de propiedad
          </label>
          <select
            value={propertyType ?? ""}
            onChange={(e) =>
              updateFilters({ propertyType: e.target.value || undefined })
            }
            className="rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
          >
            <option value="">Todos</option>
            {(typeOptions as PropertyType[]).map((type) => (
              <option key={type} value={type}>
                {PROPERTY_TYPE_LABELS[type]}
              </option>
            ))}
          </select>
        </div>

        {/* Department */}
        <div className="flex flex-col gap-1 min-w-[150px]">
          <label className="text-xs font-medium text-neutral-500">
            Departamento
          </label>
          <select
            value={department ?? ""}
            onChange={(e) =>
              updateFilters({ department: e.target.value || undefined })
            }
            className="rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
          >
            <option value="">Todos</option>
            {URUGUAY_DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        {/* Clear */}
        {hasFilters && (
          <button
            onClick={() =>
              router.push(pathname)
            }
            className="rounded-md border border-neutral-200 px-3 py-2 text-sm text-neutral-500 transition-colors hover:border-neutral-400 hover:text-neutral-900"
          >
            Limpiar filtros
          </button>
        )}
      </div>
    </div>
  );
}
