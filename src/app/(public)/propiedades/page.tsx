import type { Metadata } from "next";
import { PropertyGrid } from "@/components/public/property-grid";
import { PropertyFilters } from "@/components/public/property-filters";
import { Pagination } from "@/components/public/pagination";
import { getPublicProperties } from "@/services/properties/get-public-properties";
import type { PropertySegment, OperationType, PropertyType } from "@/types/public-property";

export const metadata: Metadata = {
  title: "Propiedades",
  description:
    "Listado de propiedades urbanas y rurales en Uruguay. Filtrá por tipo, departamento y operación.",
};

// Enum guard helpers — prevent invalid values from reaching Prisma
const VALID_SEGMENTS: PropertySegment[] = ["URBAN", "RURAL"];
const VALID_OPERATIONS: OperationType[] = ["SALE", "RENT"];
const VALID_TYPES: PropertyType[] = [
  "HOUSE", "APARTMENT", "URBAN_LAND", "COMMERCIAL", "OFFICE", "WAREHOUSE",
  "FARM_AGRICULTURAL", "FARM_LIVESTOCK", "FARM_MIXED", "FARM_FORESTRY",
  "FARM_DAIRY", "FARM_RICE", "CHACRA", "RURAL_FRACTION", "QUINTA",
  "MIXED_ESTABLISHMENT",
];

interface SearchParams {
  segment?: string;
  operationType?: string;
  propertyType?: string;
  department?: string;
  page?: string;
}

interface Props {
  searchParams: Promise<SearchParams>;
}

export default async function PropiedadesPage({ searchParams }: Props) {
  const params = await searchParams;

  const segment = VALID_SEGMENTS.includes(params.segment as PropertySegment)
    ? (params.segment as PropertySegment)
    : undefined;

  const operationType = VALID_OPERATIONS.includes(
    params.operationType as OperationType
  )
    ? (params.operationType as OperationType)
    : undefined;

  const propertyType = VALID_TYPES.includes(params.propertyType as PropertyType)
    ? (params.propertyType as PropertyType)
    : undefined;

  const department = params.department?.trim() || undefined;
  const page = Math.max(1, Number(params.page) || 1);

  const { properties, total, totalPages } = await getPublicProperties({
    segment,
    operationType,
    propertyType,
    department,
    page,
  });

  const currentParams: Record<string, string | undefined> = {
    segment: params.segment,
    operationType: params.operationType,
    propertyType: params.propertyType,
    department: params.department,
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">Propiedades</h1>
        <p className="mt-1 text-sm text-neutral-500">
          {total} {total === 1 ? "propiedad encontrada" : "propiedades encontradas"}
        </p>
      </div>

      {/* Filters */}
      <PropertyFilters
        segment={params.segment}
        operationType={params.operationType}
        propertyType={params.propertyType}
        department={params.department}
      />

      {/* Grid */}
      <PropertyGrid properties={properties} />

      {/* Pagination */}
      <Pagination
        page={page}
        totalPages={totalPages}
        total={total}
        basePath="/propiedades"
        currentParams={currentParams}
      />
    </div>
  );
}
