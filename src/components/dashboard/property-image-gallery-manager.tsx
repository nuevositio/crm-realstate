"use client";

import { useRouter } from "next/navigation";
import { PropertyImageUpload } from "./property-image-upload";
import { PropertyImageCard } from "./property-image-card";
import type { PropertyImage } from "@/types/property";

interface Props {
  propertyId: string;
  images: PropertyImage[];
}

export function PropertyImageGalleryManager({ propertyId, images }: Props) {
  const router = useRouter();
  const sortedImages = [...images].sort((a, b) => a.sortOrder - b.sortOrder);

  function handleSuccess() {
    router.refresh();
  }

  return (
    <section className="rounded-lg border bg-white p-6 shadow-sm space-y-4">
      <h2 className="text-base font-semibold text-gray-900">
        Imágenes ({sortedImages.length})
      </h2>

      <PropertyImageUpload
        propertyId={propertyId}
        currentCount={sortedImages.length}
        onSuccess={handleSuccess}
      />

      {sortedImages.length === 0 ? (
        <p className="py-4 text-center text-sm text-gray-400">
          No hay imágenes. Sube la primera imagen para esta propiedad.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {sortedImages.map((image) => (
            <PropertyImageCard
              key={image.id}
              image={image}
              allImages={sortedImages}
              onSuccess={handleSuccess}
            />
          ))}
        </div>
      )}
    </section>
  );
}
