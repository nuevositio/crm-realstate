"use client";

import { useRef, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import {
  validateImageFiles,
  ACCEPTED_IMAGE_INPUT,
  MAX_IMAGES_PER_PROPERTY,
} from "@/lib/validations/upload";
import { uploadPropertyImagesAction } from "@/app/dashboard/properties/[id]/images/actions";

interface Props {
  propertyId: string;
  currentCount: number;
  onSuccess: () => void;
}

export function PropertyImageUpload({ propertyId, currentCount, onSuccess }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [clientErrors, setClientErrors] = useState<string[]>([]);
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const remaining = MAX_IMAGES_PER_PROPERTY - currentCount;

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    setClientErrors([]);
    setServerMessage(null);

    const errors = validateImageFiles(files);
    if (errors.length) {
      setClientErrors(errors.map((ve) => `${ve.file}: ${ve.message}`));
      setSelectedFiles([]);
      return;
    }

    setSelectedFiles(files);
  }

  function handleUpload() {
    if (!selectedFiles.length) return;

    startTransition(async () => {
      const formData = new FormData();
      for (const file of selectedFiles) {
        formData.append("files", file);
      }

      const result = await uploadPropertyImagesAction(propertyId, formData);

      if (result.error) {
        setServerMessage(result.error);
      } else {
        setSelectedFiles([]);
        setServerMessage(null);
        if (inputRef.current) inputRef.current.value = "";
        onSuccess();
      }
    });
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3 flex-wrap">
        <label className="flex-1 min-w-0">
          <input
            ref={inputRef}
            type="file"
            multiple
            accept={ACCEPTED_IMAGE_INPUT}
            onChange={handleFileChange}
            disabled={isPending || remaining <= 0}
            className="block w-full text-sm text-gray-600
              file:mr-3 file:rounded-md file:border file:border-gray-300
              file:bg-white file:px-3 file:py-1.5 file:text-sm file:font-medium
              file:text-gray-700 hover:file:bg-gray-50
              disabled:opacity-50 disabled:pointer-events-none"
          />
        </label>
        <Button
          variant="primary"
          size="sm"
          onClick={handleUpload}
          disabled={isPending || selectedFiles.length === 0}
          isLoading={isPending}
        >
          Subir
        </Button>
      </div>

      {remaining <= 0 && (
        <p className="text-xs text-amber-600">
          Límite de imágenes alcanzado ({MAX_IMAGES_PER_PROPERTY} máx.).
        </p>
      )}

      {selectedFiles.length > 0 && (
        <ul className="text-xs text-gray-600 space-y-0.5">
          {selectedFiles.map((f) => (
            <li key={f.name}>
              {f.name}{" "}
              <span className="text-gray-400">
                ({(f.size / 1024 / 1024).toFixed(1)} MB)
              </span>
            </li>
          ))}
        </ul>
      )}

      {clientErrors.length > 0 && (
        <ul className="text-xs text-red-600 space-y-0.5">
          {clientErrors.map((e, i) => (
            <li key={i}>{e}</li>
          ))}
        </ul>
      )}

      {serverMessage && (
        <p className="text-xs text-red-600">{serverMessage}</p>
      )}
    </div>
  );
}
