"use client";

import { useState } from "react";
import Image from "next/image";
import type { PublicImage } from "@/types/public-property";

interface Props {
  images: PublicImage[];
  title: string;
}

export function PropertyGallery({ images, title }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (images.length === 0) {
    return (
      <div className="flex aspect-video w-full items-center justify-center rounded-xl bg-neutral-100">
        <div className="text-center">
          <svg
            className="mx-auto h-12 w-12 text-neutral-300"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1}
              d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3 20.25h18v-15a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 5.25v15z"
            />
          </svg>
          <p className="mt-2 text-sm text-neutral-400">Sin imágenes</p>
        </div>
      </div>
    );
  }

  const active = images[activeIndex];

  return (
    <div className="space-y-3">
      {/* Main image */}
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-neutral-100">
        <Image
          src={active.url}
          alt={active.altText ?? title}
          fill
          className="object-cover"
          priority
          sizes="(max-width: 1024px) 100vw, 56rem"
        />
        {/* Counter */}
        {images.length > 1 && (
          <div className="absolute bottom-3 right-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white">
            {activeIndex + 1} / {images.length}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {images.map((img, i) => (
            <button
              key={img.id}
              onClick={() => setActiveIndex(i)}
              aria-label={`Ver imagen ${i + 1}`}
              className={[
                "relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition-all",
                i === activeIndex
                  ? "border-neutral-900 opacity-100"
                  : "border-transparent opacity-60 hover:opacity-80",
              ].join(" ")}
            >
              <Image
                src={img.url}
                alt=""
                fill
                className="object-cover"
                sizes="96px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
