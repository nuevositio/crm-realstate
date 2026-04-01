"use client";

import { useTransition } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PropertyBaseFields } from "@/components/dashboard/property-base-fields";
import { PropertyUrbanFields } from "@/components/dashboard/property-urban-fields";
import { PropertyRuralFields } from "@/components/dashboard/property-rural-fields";
import { Button } from "@/components/ui/button";
import {
  createPropertySchema,
  updatePropertySchema,
  type CreatePropertyInput,
  type UpdatePropertyInput,
} from "@/lib/validations/property";

type CreateProps = {
  mode: "create";
  defaultValues?: Partial<CreatePropertyInput>;
  action: (data: CreatePropertyInput) => Promise<{ error?: string }>;
};

type EditProps = {
  mode: "edit";
  defaultValues: UpdatePropertyInput;
  action: (data: UpdatePropertyInput) => Promise<{ error?: string }>;
};

type FormProps = CreateProps | EditProps;

export function PropertyForm(props: FormProps) {
  const [isPending, startTransition] = useTransition();
  const schema = props.mode === "create" ? createPropertySchema : updatePropertySchema;

  const methods = useForm<CreatePropertyInput | UpdatePropertyInput>({
    resolver: zodResolver(schema),
    defaultValues: props.defaultValues ?? {
      segment: "URBAN",
      operationType: "SALE",
      publishStatus: "DRAFT",
      currency: "USD",
      featured: false,
      priceOnRequest: false,
    },
  });

  const {
    handleSubmit,
    watch,
    formState: { errors },
  } = methods;

  const segment = watch("segment");

  function onSubmit(data: CreatePropertyInput | UpdatePropertyInput) {
    startTransition(async () => {
      let result: { error?: string };
      if (props.mode === "create") {
        result = await props.action(data as CreatePropertyInput);
      } else {
        result = await props.action(data as UpdatePropertyInput);
      }
      if (result?.error) {
        methods.setError("root", { message: result.error });
      }
    });
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-8">
        {/* Global error */}
        {errors.root && (
          <div className="rounded-md bg-red-50 border border-red-200 p-3 text-sm text-red-700">
            {errors.root.message}
          </div>
        )}

        {/* Base fields */}
        <section className="rounded-lg border bg-white p-6 shadow-sm">
          <h2 className="text-base font-semibold text-gray-900 mb-4">
            Información general
          </h2>
          <PropertyBaseFields />
        </section>

        {/* Segment-specific fields */}
        <section className="rounded-lg border bg-white p-6 shadow-sm">
          {segment === "URBAN" ? <PropertyUrbanFields /> : <PropertyRuralFields />}
        </section>

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <Button
            type="button"
            variant="secondary"
            onClick={() => window.history.back()}
            disabled={isPending}
          >
            Cancelar
          </Button>
          <Button type="submit" isLoading={isPending}>
            {props.mode === "create" ? "Crear propiedad" : "Guardar cambios"}
          </Button>
        </div>
      </form>
    </FormProvider>
  );
}
