/**
 * Public-facing types for the property portal.
 * These intentionally omit internal fields: agentId, storagePath, publishStatus.
 */

import type {
  PropertySegment,
  PropertyType,
  OperationType,
  RuralUseType,
} from "./property";

export type { PropertySegment, PropertyType, OperationType, RuralUseType };

// ---------------------------------------------------------------------------
// Image (public — no storagePath)
// ---------------------------------------------------------------------------

export interface PublicImage {
  id: string;
  url: string;
  altText: string | null;
  isCover: boolean;
  sortOrder: number;
}

// ---------------------------------------------------------------------------
// Urban details (public)
// ---------------------------------------------------------------------------

export interface PublicUrbanDetails {
  bedrooms: number | null;
  bathrooms: number | null;
  garages: number | null;
  areaBuiltM2: number | null;
  areaTotalM2: number | null;
  floors: number | null;
  expenses: number | null;
  expensesCurrency: string | null;
  hasElevator: boolean;
  hasPool: boolean;
  hasGarden: boolean;
  hasStorageRoom: boolean;
  hasLaundry: boolean;
  hasSecurity: boolean;
  hasGym: boolean;
  allowsPets: boolean;
  age: number | null;
  condition: string | null;
}

// ---------------------------------------------------------------------------
// Rural details (public)
// ---------------------------------------------------------------------------

export interface PublicRuralDetails {
  areaHectares: number;
  coneatIndex: number | null;
  primaryUse: RuralUseType;
  secondaryUse: RuralUseType | null;
  hasWater: boolean;
  waterNotes: string | null;
  hasElectricity: boolean;
  hasMainHouse: boolean;
  hasStaffHouse: boolean;
  hasShed: boolean;
  hasCorrals: boolean;
  hasLoadingDock: boolean;
  hasFencing: boolean;
  hasInternalRoads: boolean;
  hasStreamOrRiver: boolean;
  hasNativeForest: boolean;
  forestedAreaHectares: number | null;
  forestryPriority: boolean;
  improvementsNotes: string | null;
  soilNotes: string | null;
  infrastructureNotes: string | null;
}

// ---------------------------------------------------------------------------
// Card (listing)
// ---------------------------------------------------------------------------

export interface PublicPropertyCard {
  id: string;
  slug: string;
  code: string;
  title: string;
  segment: PropertySegment;
  propertyType: PropertyType;
  operationType: OperationType;
  featured: boolean;
  department: string;
  locality: string;
  price: number | null;
  currency: string;
  priceOnRequest: boolean;
  coverImage: PublicImage | null;
  urbanDetails: Pick<PublicUrbanDetails, "bedrooms" | "bathrooms" | "areaBuiltM2"> | null;
  ruralDetails: Pick<PublicRuralDetails, "areaHectares"> | null;
}

// ---------------------------------------------------------------------------
// Detail (individual property page)
// ---------------------------------------------------------------------------

export interface PublicPropertyDetail {
  id: string;
  slug: string;
  code: string;
  title: string;
  description: string | null;
  segment: PropertySegment;
  propertyType: PropertyType;
  operationType: OperationType;
  featured: boolean;
  department: string;
  locality: string;
  neighborhood: string | null;
  addressText: string | null;
  price: number | null;
  currency: string;
  priceOnRequest: boolean;
  images: PublicImage[];
  urbanDetails: PublicUrbanDetails | null;
  ruralDetails: PublicRuralDetails | null;
}

// ---------------------------------------------------------------------------
// Filter options and result types
// ---------------------------------------------------------------------------

export interface PublicPropertiesFilters {
  segment?: PropertySegment;
  operationType?: OperationType;
  propertyType?: PropertyType;
  department?: string;
  featured?: boolean;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  pageSize?: number;
}

export interface PublicPropertiesResult {
  properties: PublicPropertyCard[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
