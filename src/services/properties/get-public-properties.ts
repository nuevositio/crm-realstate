import { prisma } from "@/lib/db/prisma";
import type { Prisma } from "@/generated/prisma/client";
import type {
  PublicPropertiesFilters,
  PublicPropertiesResult,
  PublicPropertyCard,
} from "@/types/public-property";

const DEFAULT_PAGE_SIZE = 12;

/**
 * Fetch published properties for the public portal.
 * publishStatus = PUBLISHED is ALWAYS applied — never overridable from outside.
 */
export async function getPublicProperties(
  filters: PublicPropertiesFilters = {}
): Promise<PublicPropertiesResult> {
  const {
    segment,
    operationType,
    propertyType,
    department,
    featured,
    minPrice,
    maxPrice,
    page = 1,
    pageSize = DEFAULT_PAGE_SIZE,
  } = filters;

  const where: Prisma.PropertyWhereInput = {
    publishStatus: "PUBLISHED",
  };

  if (segment) where.segment = segment;
  if (operationType) where.operationType = operationType;
  if (propertyType) where.propertyType = propertyType;
  if (department) where.department = { equals: department, mode: "insensitive" };
  if (featured) where.featured = true;

  if (minPrice != null || maxPrice != null) {
    where.priceOnRequest = false;
    where.price = {
      ...(minPrice != null ? { gte: minPrice } : {}),
      ...(maxPrice != null ? { lte: maxPrice } : {}),
    };
  }

  const skip = (page - 1) * pageSize;

  const [total, rows] = await Promise.all([
    prisma.property.count({ where }),
    prisma.property.findMany({
      where,
      skip,
      take: pageSize,
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
      select: {
        id: true,
        code: true,
        slug: true,
        title: true,
        segment: true,
        propertyType: true,
        operationType: true,
        featured: true,
        department: true,
        locality: true,
        price: true,
        currency: true,
        priceOnRequest: true,
        images: {
          where: { isCover: true },
          take: 1,
          select: {
            id: true,
            url: true,
            altText: true,
            isCover: true,
            sortOrder: true,
          },
        },
        urbanDetails: {
          select: { bedrooms: true, bathrooms: true, areaBuiltM2: true },
        },
        ruralDetails: {
          select: { areaHectares: true },
        },
      },
    }),
  ]);

  const properties: PublicPropertyCard[] = rows.map((row) => ({
    id: row.id,
    code: row.code,
    slug: row.slug,
    title: row.title,
    segment: row.segment as PublicPropertyCard["segment"],
    propertyType: row.propertyType as PublicPropertyCard["propertyType"],
    operationType: row.operationType as PublicPropertyCard["operationType"],
    featured: row.featured,
    department: row.department,
    locality: row.locality,
    price: row.price ? Number(row.price) : null,
    currency: row.currency,
    priceOnRequest: row.priceOnRequest,
    coverImage: row.images[0] ?? null,
    urbanDetails: row.urbanDetails
      ? {
          bedrooms: row.urbanDetails.bedrooms,
          bathrooms: row.urbanDetails.bathrooms,
          areaBuiltM2: row.urbanDetails.areaBuiltM2
            ? Number(row.urbanDetails.areaBuiltM2)
            : null,
        }
      : null,
    ruralDetails: row.ruralDetails
      ? { areaHectares: Number(row.ruralDetails.areaHectares) }
      : null,
  }));

  return {
    properties,
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
  };
}
