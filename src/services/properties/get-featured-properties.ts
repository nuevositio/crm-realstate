import { getPublicProperties } from "./get-public-properties";
import type { PublicPropertyCard } from "@/types/public-property";

/**
 * Returns featured published properties for the home page.
 * Falls back to most recent published properties if no featured ones exist.
 */
export async function getFeaturedProperties(
  limit = 6
): Promise<PublicPropertyCard[]> {
  const featured = await getPublicProperties({
    featured: true,
    pageSize: limit,
    page: 1,
  });

  if (featured.properties.length > 0) {
    return featured.properties;
  }

  // Fallback: most recent published
  const recent = await getPublicProperties({ pageSize: limit, page: 1 });
  return recent.properties;
}
