import { notFound } from "next/navigation";
import { getPropertyById } from "@/services/properties/get-property-by-id";
import { EditPropertyForm } from "./edit-property-form";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditPropertyPage({ params }: Props) {
  const { id } = await params;
  const property = await getPropertyById(id);

  if (!property) notFound();

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">Editar propiedad</h1>
        <p className="text-sm text-gray-500 mt-0.5">
          <span className="font-mono text-xs text-gray-400">{property.code}</span>
          {" · "}
          {property.title}
        </p>
      </div>

      <EditPropertyForm property={property} />
    </div>
  );
}

