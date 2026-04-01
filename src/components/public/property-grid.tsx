import { PropertyCard } from "./property-card";
import type { PublicPropertyCard } from "@/types/public-property";

interface Props {
  properties: PublicPropertyCard[];
  emptyMessage?: string;
}

export function PropertyGrid({
  properties,
  emptyMessage = "No se encontraron propiedades con los filtros seleccionados.",
}: Props) {
  if (properties.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="text-sm text-neutral-500">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
}
