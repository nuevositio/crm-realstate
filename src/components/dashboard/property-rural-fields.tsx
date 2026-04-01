"use client";

import { useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";

const PROPERTY_TYPES_RURAL = [
  { value: "FARM_AGRICULTURAL", label: "Chacra agrícola" },
  { value: "FARM_LIVESTOCK", label: "Estancia ganadera" },
  { value: "FARM_MIXED", label: "Campo mixto" },
  { value: "FARM_FORESTRY", label: "Campo forestal" },
  { value: "FARM_DAIRY", label: "Tambo" },
  { value: "FARM_RICE", label: "Arrozal" },
  { value: "CHACRA", label: "Chacra" },
  { value: "RURAL_FRACTION", label: "Fracción rural" },
  { value: "QUINTA", label: "Quinta" },
  { value: "MIXED_ESTABLISHMENT", label: "Establecimiento mixto" },
];

const RURAL_USE_OPTIONS = [
  { value: "AGRICULTURAL", label: "Agrícola" },
  { value: "LIVESTOCK", label: "Ganadero" },
  { value: "MIXED", label: "Mixto" },
  { value: "FORESTRY", label: "Forestal" },
  { value: "DAIRY", label: "Lechero / Tambo" },
  { value: "RICE", label: "Arrocero" },
  { value: "INTENSIVE", label: "Intensivo" },
  { value: "RECREATIONAL", label: "Recreativo / Turístico" },
  { value: "TOURISM", label: "Turismo" },
];

export function PropertyRuralFields() {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const ruralErrors = errors.ruralDetails as Record<string, { message?: string }> | undefined;

  return (
    <div className="space-y-6">
      <h3 className="text-sm font-semibold text-gray-800 border-b pb-2">
        Detalles rurales
      </h3>

      {/* Type */}
      <Select
        label="Tipo de establecimiento *"
        options={PROPERTY_TYPES_RURAL}
        placeholder="Seleccionar..."
        error={(errors.propertyType?.message as string) ?? undefined}
        {...register("propertyType")}
      />

      {/* Land */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Input
          label="Hectáreas *"
          type="number"
          min={0}
          step="0.01"
          error={ruralErrors?.areaHectares?.message}
          {...register("ruralDetails.areaHectares", { valueAsNumber: true })}
        />
        <Input
          label="Índice CONEAT"
          type="number"
          min={0}
          max={300}
          step="0.01"
          hint="Ej: 100 = índice base"
          error={ruralErrors?.coneatIndex?.message}
          {...register("ruralDetails.coneatIndex", { valueAsNumber: true })}
        />
        <Input
          label="Hectáreas forestadas"
          type="number"
          min={0}
          step="0.01"
          error={ruralErrors?.forestedAreaHectares?.message}
          {...register("ruralDetails.forestedAreaHectares", { valueAsNumber: true })}
        />
      </div>

      {/* Use type */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Select
          label="Uso principal *"
          options={RURAL_USE_OPTIONS}
          placeholder="Seleccionar..."
          error={ruralErrors?.primaryUse?.message}
          {...register("ruralDetails.primaryUse")}
        />
        <Select
          label="Uso secundario"
          options={RURAL_USE_OPTIONS}
          placeholder="Sin uso secundario"
          error={ruralErrors?.secondaryUse?.message}
          {...register("ruralDetails.secondaryUse")}
        />
      </div>

      {/* Water & energy */}
      <div className="space-y-3">
        <p className="text-sm font-medium text-gray-700">Agua y energía</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Checkbox label="Tiene agua" {...register("ruralDetails.hasWater")} />
          <Checkbox label="Tiene electricidad" {...register("ruralDetails.hasElectricity")} />
          <Checkbox label="Arroyo / Río" {...register("ruralDetails.hasStreamOrRiver")} />
        </div>
        <Input
          label="Notas de agua"
          placeholder="Ej: Tajamares, pozos, represa..."
          {...register("ruralDetails.waterNotes")}
          error={ruralErrors?.waterNotes?.message}
        />
      </div>

      {/* Infrastructure */}
      <div>
        <p className="text-sm font-medium text-gray-700 mb-3">Infraestructura</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <Checkbox label="Casa principal" {...register("ruralDetails.hasMainHouse")} />
          <Checkbox label="Casa personal" {...register("ruralDetails.hasStaffHouse")} />
          <Checkbox label="Galpón" {...register("ruralDetails.hasShed")} />
          <Checkbox label="Corrales" {...register("ruralDetails.hasCorrals")} />
          <Checkbox label="Embarcadero" {...register("ruralDetails.hasLoadingDock")} />
          <Checkbox label="Alambrado" {...register("ruralDetails.hasFencing")} />
          <Checkbox label="Caminos internos" {...register("ruralDetails.hasInternalRoads")} />
          <Checkbox label="Monte nativo" {...register("ruralDetails.hasNativeForest")} />
          <Checkbox label="Prioridad forestal" {...register("ruralDetails.forestryPriority")} />
        </div>
      </div>

      {/* Notes */}
      <div className="space-y-4">
        <Textarea
          label="Notas de mejoras"
          placeholder="Descripción de mejoras, construcciones, etc."
          rows={3}
          {...register("ruralDetails.improvementsNotes")}
          error={ruralErrors?.improvementsNotes?.message}
        />
        <Textarea
          label="Notas de suelo"
          placeholder="Tipo de suelo, aptitud, observaciones..."
          rows={3}
          {...register("ruralDetails.soilNotes")}
          error={ruralErrors?.soilNotes?.message}
        />
        <Textarea
          label="Notas de infraestructura"
          placeholder="Estado de caminos, alambrados, etc."
          rows={3}
          {...register("ruralDetails.infrastructureNotes")}
          error={ruralErrors?.infrastructureNotes?.message}
        />
      </div>
    </div>
  );
}
