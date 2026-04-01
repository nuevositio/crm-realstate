"use client";

import { PropertyForm } from "@/components/dashboard/property-form";
import { createPropertyAction } from "@/app/dashboard/properties/actions";
import type { CreatePropertyInput } from "@/lib/validations/property";

export default function NewPropertyPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">Nueva propiedad</h1>
        <p className="text-sm text-gray-500 mt-0.5">
          Completa los campos para publicar una nueva propiedad
        </p>
      </div>

      <PropertyForm
        mode="create"
        action={(data: CreatePropertyInput) => createPropertyAction(data)}
      />
    </div>
  );
}

