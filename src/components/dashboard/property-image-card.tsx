"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  deletePropertyImageAction,
  setPrimaryPropertyImageAction,
  reorderPropertyImagesAction,
} from "@/app/dashboard/properties/[id]/images/actions";
import type { PropertyImage } from "@/types/property";

interface Props {
  image: PropertyImage;
  allImages: PropertyImage[];
  onSuccess: () => void;
}

export function PropertyImageCard({ image, allImages, onSuccess }: Props) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const sortedImages = [...allImages].sort((a, b) => a.sortOrder - b.sortOrder);
  const currentIndex = sortedImages.findIndex((img) => img.id === image.id);
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === sortedImages.length - 1;

  function handleMove(direction: "up" | "down") {
    const swapIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;
    const newOrder = [...sortedImages];
    const temp = newOrder[currentIndex];
    newOrder[currentIndex] = newOrder[swapIndex];
    newOrder[swapIndex] = temp;
    const updates = newOrder.map((img, idx) => ({ id: img.id, sortOrder: idx }));

    startTransition(async () => {
      setError(null);
      const result = await reorderPropertyImagesAction(image.propertyId, updates);
      if (result.error) setError(result.error);
      else onSuccess();
    });
  }

  function handleSetPrimary() {
    startTransition(async () => {
      setError(null);
      const result = await setPrimaryPropertyImageAction(image.id, image.propertyId);
      if (result.error) setError(result.error);
      else onSuccess();
    });
  }

  function handleDelete() {
    if (!window.confirm("¿Eliminar esta imagen? Esta acción no se puede deshacer.")) return;

    startTransition(async () => {
      setError(null);
      const result = await deletePropertyImageAction(image.id, image.propertyId);
      if (result.error) setError(result.error);
      else onSuccess();
    });
  }

  return (
    <div className="relative rounded-lg border bg-white overflow-hidden shadow-sm">
      <div className="relative aspect-video">
        <Image
          src={image.url}
          alt={image.altText ?? "Imagen de propiedad"}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {image.isCover && (
          <span className="absolute top-2 left-2 rounded bg-gray-900 px-2 py-0.5 text-xs font-medium text-white">
            Principal
          </span>
        )}
      </div>

      <div className="p-2 flex items-center justify-between gap-1 flex-wrap">
        <div className="flex gap-1">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => handleMove("up")}
            disabled={isPending || isFirst}
            aria-label="Mover arriba"
          >
            ↑
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => handleMove("down")}
            disabled={isPending || isLast}
            aria-label="Mover abajo"
          >
            ↓
          </Button>
        </div>
        <div className="flex gap-1">
          {!image.isCover && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleSetPrimary}
              disabled={isPending}
            >
              Principal
            </Button>
          )}
          <Button
            variant="danger"
            size="sm"
            onClick={handleDelete}
            disabled={isPending}
          >
            Eliminar
          </Button>
        </div>
      </div>

      {error && <p className="px-2 pb-2 text-xs text-red-600">{error}</p>}
    </div>
  );
}
