import { createClient } from "@supabase/supabase-js";

// Use the service role key for server-side storage operations (bypasses RLS).
// Never expose this client to the browser.
function getServiceClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY env vars"
    );
  }

  return createClient(url, key);
}

const BUCKET = "property-images";

export interface UploadResult {
  url: string;
  storagePath: string;
}

/**
 * Uploads an image file to Supabase Storage.
 * Returns the public URL and the storage path (needed for deletion).
 *
 * @param file - The File or Blob to upload
 * @param propertyId - Used to organise files under a per-property folder
 */
export async function uploadPropertyImage(
  file: File | Blob,
  propertyId: string
): Promise<UploadResult> {
  const supabase = getServiceClient();

  const extension = file instanceof File ? file.name.split(".").pop() : "jpg";
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${extension}`;
  const storagePath = `${propertyId}/${fileName}`;

  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(storagePath, file, {
      cacheControl: "3600",
      upsert: false,
    });

  if (error) throw new Error(`Upload failed: ${error.message}`);

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(storagePath);

  return { url: data.publicUrl, storagePath };
}

/**
 * Deletes an image from Supabase Storage by its storage path.
 */
export async function deletePropertyImage(storagePath: string): Promise<void> {
  const supabase = getServiceClient();

  const { error } = await supabase.storage
    .from(BUCKET)
    .remove([storagePath]);

  if (error) throw new Error(`Delete failed: ${error.message}`);
}

/**
 * Deletes all images for a given property folder.
 * Use when deleting a property to clean up storage.
 */
export async function deletePropertyFolder(propertyId: string): Promise<void> {
  const supabase = getServiceClient();

  const { data: files, error: listError } = await supabase.storage
    .from(BUCKET)
    .list(propertyId);

  if (listError) throw new Error(`List failed: ${listError.message}`);
  if (!files || files.length === 0) return;

  const paths = files.map((f) => `${propertyId}/${f.name}`);

  const { error } = await supabase.storage.from(BUCKET).remove(paths);
  if (error) throw new Error(`Delete folder failed: ${error.message}`);
}
