import { formatPrice, formatArea } from "@/lib/utils/format-price";
import type { PublicUrbanDetails } from "@/types/public-property";

interface Props {
  details: PublicUrbanDetails;
}

interface AmenityItem {
  label: string;
  value: boolean;
}

function DetailRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs text-neutral-500">{label}</dt>
      <dd className="text-sm font-medium text-neutral-900">{value}</dd>
    </div>
  );
}

export function UrbanPropertyDetails({ details: d }: Props) {
  const amenities: AmenityItem[] = [
    { label: "Ascensor", value: d.hasElevator },
    { label: "Piscina", value: d.hasPool },
    { label: "Jardín", value: d.hasGarden },
    { label: "Depósito", value: d.hasStorageRoom },
    { label: "Lavadero", value: d.hasLaundry },
    { label: "Seguridad", value: d.hasSecurity },
    { label: "Gimnasio", value: d.hasGym },
    { label: "Acepta mascotas", value: d.allowsPets },
  ].filter((a) => a.value);

  const hasDimensions =
    d.bedrooms != null ||
    d.bathrooms != null ||
    d.garages != null ||
    d.floors != null ||
    d.areaBuiltM2 != null ||
    d.areaTotalM2 != null;

  const hasMeta = d.age != null || d.condition || d.expenses != null;

  return (
    <div className="space-y-6">
      {/* Dimensions */}
      {hasDimensions && (
        <div>
          <h3 className="mb-3 text-sm font-semibold text-neutral-900">
            Dimensiones
          </h3>
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {d.bedrooms != null && (
              <DetailRow label="Dormitorios" value={d.bedrooms} />
            )}
            {d.bathrooms != null && (
              <DetailRow label="Baños" value={d.bathrooms} />
            )}
            {d.garages != null && (
              <DetailRow label="Garajes" value={d.garages} />
            )}
            {d.floors != null && (
              <DetailRow label="Pisos" value={d.floors} />
            )}
            {d.areaBuiltM2 != null && (
              <DetailRow
                label="Área construida"
                value={formatArea(d.areaBuiltM2, "m2")}
              />
            )}
            {d.areaTotalM2 != null && (
              <DetailRow
                label="Área total"
                value={formatArea(d.areaTotalM2, "m2")}
              />
            )}
          </dl>
        </div>
      )}

      {/* Meta */}
      {hasMeta && (
        <div>
          <h3 className="mb-3 text-sm font-semibold text-neutral-900">
            Características
          </h3>
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {d.age != null && (
              <DetailRow label="Antigüedad" value={`${d.age} años`} />
            )}
            {d.condition && (
              <DetailRow label="Estado" value={d.condition} />
            )}
            {d.expenses != null && (
              <DetailRow
                label="Gastos comunes"
                value={formatPrice(
                  d.expenses,
                  d.expensesCurrency ?? "UYU"
                )}
              />
            )}
          </dl>
        </div>
      )}

      {/* Amenities */}
      {amenities.length > 0 && (
        <div>
          <h3 className="mb-3 text-sm font-semibold text-neutral-900">
            Comodidades
          </h3>
          <ul className="flex flex-wrap gap-2">
            {amenities.map(({ label }) => (
              <li
                key={label}
                className="flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs text-neutral-700"
              >
                <span className="text-green-600">✓</span>
                {label}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
