"use client";

import { useFormContext, useWatch } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";

const DEPARTMENTS = [
  "Artigas", "Canelones", "Cerro Largo", "Colonia", "Durazno",
  "Flores", "Florida", "Lavalleja", "Maldonado", "Montevideo",
  "Paysandú", "Río Negro", "Rivera", "Rocha", "Salto",
  "San José", "Soriano", "Tacuarembó", "Treinta y Tres",
];

const SEGMENT_OPTIONS = [
  { value: "URBAN", label: "Urbana" },
  { value: "RURAL", label: "Rural" },
];

const OPERATION_OPTIONS_URBAN = [
  { value: "SALE", label: "Venta" },
  { value: "RENT", label: "Alquiler" },
];

const OPERATION_OPTIONS_RURAL = [
  { value: "SALE", label: "Venta" },
  { value: "LEASE", label: "Arrendamiento" },
];

const STATUS_OPTIONS = [
  { value: "DRAFT", label: "Borrador" },
  { value: "PUBLISHED", label: "Publicada" },
  { value: "ARCHIVED", label: "Archivada" },
];

const CURRENCY_OPTIONS = [
  { value: "USD", label: "USD (Dólares)" },
  { value: "UYU", label: "UYU (Pesos)" },
];

export function PropertyBaseFields() {
  const {
    register,
    setValue,
    control,
    formState: { errors },
  } = useFormContext();

  const segment = useWatch({ control, name: "segment" });
  const operationOptions = segment === "RURAL" ? OPERATION_OPTIONS_RURAL : OPERATION_OPTIONS_URBAN;

  const departments = DEPARTMENTS.map((d) => ({ value: d, label: d }));

  return (
    <div className="space-y-6">
      {/* Segment + Operation */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Select
          label="Segmento *"
          options={SEGMENT_OPTIONS}
          placeholder="Seleccionar..."
          error={errors.segment?.message as string}
          {...register("segment", {
            onChange: () => setValue("operationType", "SALE"),
          })}
        />
        <Select
          label="Operación *"
          options={operationOptions}
          placeholder="Seleccionar..."
          error={errors.operationType?.message as string}
          {...register("operationType")}
        />
      </div>

      {/* Title */}
      <Input
        label="Título *"
        placeholder="Ej: Casa 3 dormitorios en Pocitos"
        error={errors.title?.message as string}
        {...register("title")}
      />

      {/* Description */}
      <Textarea
        label="Descripción"
        placeholder="Descripción detallada de la propiedad..."
        rows={5}
        error={errors.description?.message as string}
        {...register("description")}
      />

      {/* Location */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Select
          label="Departamento *"
          options={departments}
          placeholder="Seleccionar..."
          error={errors.department?.message as string}
          {...register("department")}
        />
        <Input
          label="Localidad *"
          placeholder="Ej: Montevideo, Maldonado..."
          error={errors.locality?.message as string}
          {...register("locality")}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Dirección"
          placeholder="Ej: Av. 18 de Julio 1234"
          error={errors.addressText?.message as string}
          {...register("addressText")}
        />
        <Input
          label="Barrio"
          placeholder="Ej: Pocitos, Punta Carretas..."
          error={errors.neighborhood?.message as string}
          {...register("neighborhood")}
        />
      </div>

      {/* Pricing */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Input
          label="Precio"
          type="number"
          min={0}
          placeholder="Ej: 150000"
          error={errors.price?.message as string}
          {...register("price", { valueAsNumber: true })}
        />
        <Select
          label="Moneda"
          options={CURRENCY_OPTIONS}
          error={errors.currency?.message as string}
          {...register("currency")}
        />
        <div className="flex items-end pb-1">
          <Checkbox
            label="Precio a consultar"
            {...register("priceOnRequest")}
          />
        </div>
      </div>

      {/* Status + Featured */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Select
          label="Estado"
          options={STATUS_OPTIONS}
          error={errors.publishStatus?.message as string}
          {...register("publishStatus")}
        />
        <div className="flex items-end pb-1">
          <Checkbox
            label="Propiedad destacada"
            hint="Aparece en secciones especiales del portal"
            {...register("featured")}
          />
        </div>
      </div>
    </div>
  );
}
