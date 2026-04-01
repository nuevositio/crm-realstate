import { formatArea } from "@/lib/utils/format-price";
import { RURAL_USE_LABELS } from "@/lib/utils/property-labels";
import type { PublicRuralDetails } from "@/types/public-property";

interface Props {
  details: PublicRuralDetails;
}

function DetailRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs text-neutral-500">{label}</dt>
      <dd className="text-sm font-medium text-neutral-900">{value}</dd>
    </div>
  );
}

interface InfraItem {
  label: string;
  value: boolean;
}

export function RuralPropertyDetails({ details: d }: Props) {
  const infraBuildings: InfraItem[] = [
    { label: "Casco principal", value: d.hasMainHouse },
    { label: "Vivienda personal", value: d.hasStaffHouse },
    { label: "Galpón", value: d.hasShed },
    { label: "Corrales", value: d.hasCorrals },
    { label: "Embarcadero", value: d.hasLoadingDock },
  ].filter((i) => i.value);

  const infraLand: InfraItem[] = [
    { label: "Alambrados", value: d.hasFencing },
    { label: "Caminería interna", value: d.hasInternalRoads },
    { label: "Arroyo o río", value: d.hasStreamOrRiver },
    { label: "Monte nativo", value: d.hasNativeForest },
  ].filter((i) => i.value);

  return (
    <div className="space-y-6">
      {/* Main data */}
      <div>
        <h3 className="mb-3 text-sm font-semibold text-neutral-900">
          Datos principales
        </h3>
        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          <DetailRow
            label="Superficie"
            value={formatArea(d.areaHectares, "ha")}
          />
          {d.coneatIndex != null && (
            <DetailRow label="Índice CONEAT" value={d.coneatIndex} />
          )}
          <DetailRow
            label="Uso principal"
            value={RURAL_USE_LABELS[d.primaryUse]}
          />
          {d.secondaryUse && (
            <DetailRow
              label="Uso secundario"
              value={RURAL_USE_LABELS[d.secondaryUse]}
            />
          )}
          <DetailRow
            label="Agua"
            value={d.hasWater ? "Disponible" : "No disponible"}
          />
          {d.hasWater && d.waterNotes && (
            <DetailRow label="Notas de agua" value={d.waterNotes} />
          )}
          <DetailRow
            label="Energía eléctrica"
            value={d.hasElectricity ? "Disponible" : "No disponible"}
          />
        </dl>
      </div>

      {/* Forestry */}
      {(d.hasNativeForest || d.forestedAreaHectares != null || d.forestryPriority) && (
        <div>
          <h3 className="mb-3 text-sm font-semibold text-neutral-900">
            Forestal
          </h3>
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {d.hasNativeForest && (
              <DetailRow label="Monte nativo" value="Sí" />
            )}
            {d.forestedAreaHectares != null && (
              <DetailRow
                label="Área forestada"
                value={formatArea(d.forestedAreaHectares, "ha")}
              />
            )}
            {d.forestryPriority && (
              <DetailRow label="Prioridad forestal" value="Sí" />
            )}
          </dl>
        </div>
      )}

      {/* Infrastructure — buildings */}
      {infraBuildings.length > 0 && (
        <div>
          <h3 className="mb-3 text-sm font-semibold text-neutral-900">
            Edificaciones
          </h3>
          <ul className="flex flex-wrap gap-2">
            {infraBuildings.map(({ label }) => (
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

      {/* Infrastructure — land */}
      {infraLand.length > 0 && (
        <div>
          <h3 className="mb-3 text-sm font-semibold text-neutral-900">
            Infraestructura predial
          </h3>
          <ul className="flex flex-wrap gap-2">
            {infraLand.map(({ label }) => (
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

      {/* Notes */}
      {(d.soilNotes || d.improvementsNotes || d.infrastructureNotes) && (
        <div className="space-y-3">
          {d.soilNotes && (
            <div>
              <p className="text-xs font-semibold text-neutral-500 mb-1">
                Notas de suelo
              </p>
              <p className="text-sm text-neutral-700">{d.soilNotes}</p>
            </div>
          )}
          {d.improvementsNotes && (
            <div>
              <p className="text-xs font-semibold text-neutral-500 mb-1">
                Mejoras e infraestructura
              </p>
              <p className="text-sm text-neutral-700">{d.improvementsNotes}</p>
            </div>
          )}
          {d.infrastructureNotes && (
            <div>
              <p className="text-xs font-semibold text-neutral-500 mb-1">
                Observaciones
              </p>
              <p className="text-sm text-neutral-700">
                {d.infrastructureNotes}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
