"use client";

import { useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

const PROPERTY_TYPES_URBAN = [
  { value: "HOUSE", label: "Casa" },
  { value: "APARTMENT", label: "Apartamento" },
  { value: "URBAN_LAND", label: "Solar / Terreno urbano" },
  { value: "COMMERCIAL", label: "Local comercial" },
  { value: "OFFICE", label: "Oficina" },
  { value: "WAREHOUSE", label: "Depósito / Galpón" },
];

const CURRENCY_OPTIONS = [
  { value: "USD", label: "USD" },
  { value: "UYU", label: "UYU" },
];

export function PropertyUrbanFields() {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div className="space-y-6">
      <h3 className="text-sm font-semibold text-gray-800 border-b pb-2">
        Detalles urbanos
      </h3>

      {/* Type */}
      <Select
        label="Tipo de propiedad *"
        options={PROPERTY_TYPES_URBAN}
        placeholder="Seleccionar..."
        error={(errors.propertyType?.message as string) ?? undefined}
        {...register("propertyType")}
      />

      {/* Core dimensions */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <Input
          label="Dormitorios"
          type="number"
          min={0}
          {...register("urbanDetails.bedrooms", { valueAsNumber: true })}
          error={(errors.urbanDetails as Record<string, { message?: string }>)?.bedrooms?.message}
        />
        <Input
          label="Baños"
          type="number"
          min={0}
          {...register("urbanDetails.bathrooms", { valueAsNumber: true })}
          error={(errors.urbanDetails as Record<string, { message?: string }>)?.bathrooms?.message}
        />
        <Input
          label="Garajes"
          type="number"
          min={0}
          {...register("urbanDetails.garages", { valueAsNumber: true })}
          error={(errors.urbanDetails as Record<string, { message?: string }>)?.garages?.message}
        />
      </div>

      {/* Areas */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Input
          label="Área construida (m²)"
          type="number"
          min={0}
          step="0.01"
          {...register("urbanDetails.areaBuiltM2", { valueAsNumber: true })}
          error={(errors.urbanDetails as Record<string, { message?: string }>)?.areaBuiltM2?.message}
        />
        <Input
          label="Área total (m²)"
          type="number"
          min={0}
          step="0.01"
          {...register("urbanDetails.areaTotalM2", { valueAsNumber: true })}
          error={(errors.urbanDetails as Record<string, { message?: string }>)?.areaTotalM2?.message}
        />
        <Input
          label="Pisos"
          type="number"
          min={1}
          {...register("urbanDetails.floors", { valueAsNumber: true })}
          error={(errors.urbanDetails as Record<string, { message?: string }>)?.floors?.message}
        />
      </div>

      {/* Expenses */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Gastos comunes"
          type="number"
          min={0}
          {...register("urbanDetails.expenses", { valueAsNumber: true })}
          error={(errors.urbanDetails as Record<string, { message?: string }>)?.expenses?.message}
        />
        <Select
          label="Moneda gastos"
          options={CURRENCY_OPTIONS}
          {...register("urbanDetails.expensesCurrency")}
          error={(errors.urbanDetails as Record<string, { message?: string }>)?.expensesCurrency?.message}
        />
      </div>

      {/* Age / Condition */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Antigüedad (años)"
          type="number"
          min={0}
          {...register("urbanDetails.age", { valueAsNumber: true })}
          error={(errors.urbanDetails as Record<string, { message?: string }>)?.age?.message}
        />
        <Input
          label="Estado"
          placeholder="Ej: A nuevo, Muy bueno..."
          {...register("urbanDetails.condition")}
          error={(errors.urbanDetails as Record<string, { message?: string }>)?.condition?.message}
        />
      </div>

      {/* Amenities */}
      <div>
        <p className="text-sm font-medium text-gray-700 mb-3">Amenidades</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Checkbox label="Ascensor" {...register("urbanDetails.hasElevator")} />
          <Checkbox label="Piscina" {...register("urbanDetails.hasPool")} />
          <Checkbox label="Jardín" {...register("urbanDetails.hasGarden")} />
          <Checkbox label="Depósito" {...register("urbanDetails.hasStorageRoom")} />
          <Checkbox label="Lavandería" {...register("urbanDetails.hasLaundry")} />
          <Checkbox label="Seguridad" {...register("urbanDetails.hasSecurity")} />
          <Checkbox label="Gimnasio" {...register("urbanDetails.hasGym")} />
          <Checkbox label="Acepta mascotas" {...register("urbanDetails.allowsPets")} />
        </div>
      </div>
    </div>
  );
}
