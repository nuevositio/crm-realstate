/**
 * Validation constants and helpers for image uploads.
 * Used both client-side (instant feedback) and server-side (never trust the client).
 */

export const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
] as const;

export type AllowedImageType = (typeof ALLOWED_IMAGE_TYPES)[number];

/** 8 MB in bytes */
export const MAX_IMAGE_SIZE_BYTES = 8 * 1024 * 1024;

/** Maximum images allowed per property */
export const MAX_IMAGES_PER_PROPERTY = 20;

/** Accepted MIME types as a comma-separated string for <input accept="..."> */
export const ACCEPTED_IMAGE_INPUT = ALLOWED_IMAGE_TYPES.join(",");

export interface FileValidationError {
  file: string;
  message: string;
}

/** Validates a single File. Returns an error message string or null if valid. */
export function validateImageFile(file: File): string | null {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type as AllowedImageType)) {
    return "Formato no permitido. Use JPG, PNG o WebP.";
  }
  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return "El archivo supera el límite de 8 MB.";
  }
  return null;
}

/** Validates an array of files. Returns an array of errors (empty = all valid). */
export function validateImageFiles(files: File[]): FileValidationError[] {
  return files
    .map((file) => {
      const error = validateImageFile(file);
      return error ? { file: file.name, message: error } : null;
    })
    .filter((e): e is FileValidationError => e !== null);
}
