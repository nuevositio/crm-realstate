import { prisma } from "@/lib/db/prisma";
import type { PropertyCard, PublishStatus, PropertySegment } from "@/types/property";
import type { Prisma } from "@/generated/prisma/client";

export interface GetPropertiesOptions {
  publishStatus?: PublishStatus;
  segment?: PropertySegment;
  agentId?: string;
  page?: number;
  pageSize?: number;
  search?: string;
}

export interface GetPropertiesResult {
  properties: PropertyCard[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export async function getProperties(
  options: GetPropertiesOptions = {}
): Promise<GetPropertiesResult> {
  const { publishStatus, segment, agentId, page = 1, pageSize = 20, search } = options;

  const where: Prisma.PropertyWhereInput = {};

  if (publishStatus) where.publishStatus = publishStatus;
  if (segment) where.segment = segment;
  if (agentId) where.agentId = agentId;
  if (search) {
    where.OR = [
      { title: { contains: search, mode: "insensitive" } },
      { code: { contains: search, mode: "insensitive" } },
      { locality: { contains: search, mode: "insensitive" } },
    ];
  }

  const skip = (page - 1) * pageSize;

  const [total, rows] = await Promise.all([
    prisma.property.count({ where }),
    prisma.property.findMany({
      where,
      skip,
      take: pageSize,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        code: true,
        slug: true,
        title: true,
        segment: true,
        propertyType: true,
        operationType: true,
        publishStatus: true,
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
            propertyId: true,
            url: true,
            storagePath: true,
            altText: true,
            isCover: true,
            sortOrder: true,
            createdAt: true,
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

  const properties: PropertyCard[] = rows.map((row) => ({
    id: row.id,
    code: row.code,
    slug: row.slug,
    title: row.title,
    segment: row.segment as PropertyCard["segment"],
    propertyType: row.propertyType as PropertyCard["propertyType"],
    operationType: row.operationType as PropertyCard["operationType"],
    publishStatus: row.publishStatus as PropertyCard["publishStatus"],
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
