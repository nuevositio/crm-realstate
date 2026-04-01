import type { UserSummary } from "./user";

export type PropertySegment = "URBAN" | "RURAL";

export type PropertyType =
  | "HOUSE"
  | "APARTMENT"
  | "URBAN_LAND"
  | "COMMERCIAL"
  | "OFFICE"
  | "WAREHOUSE"
  | "FARM_AGRICULTURAL"
  | "FARM_LIVESTOCK"
  | "FARM_MIXED"
  | "FARM_FORESTRY"
  | "FARM_DAIRY"
  | "FARM_RICE"
  | "CHACRA"
  | "RURAL_FRACTION"
  | "QUINTA"
  | "MIXED_ESTABLISHMENT";

export type OperationType = "SALE" | "RENT";

export type PublishStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export type RuralUseType =
  | "AGRICULTURAL"
  | "LIVESTOCK"
  | "MIXED"
  | "FORESTRY"
  | "DAIRY"
  | "RICE"
  | "INTENSIVE"
  | "RECREATIONAL"
  | "TOURISM";

export interface PropertyImage {
  id: string;
  propertyId: string;
  url: string;
  storagePath: string;
  altText: string | null;
  isCover: boolean;
  sortOrder: number;
  createdAt: Date;
}

export interface PropertyUrbanDetails {
  id: string;
  propertyId: string;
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
  heatingType: string | null;
}

export interface PropertyRuralDetails {
  id: string;
  propertyId: string;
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

export interface Property {
  id: string;
  code: string;
  slug: string;
  title: string;
  description: string | null;
  segment: PropertySegment;
  propertyType: PropertyType;
  operationType: OperationType;
  publishStatus: PublishStatus;
  featured: boolean;
  department: string;
  locality: string;
  addressText: string | null;
  neighborhood: string | null;
  latitude: number | null;
  longitude: number | null;
  price: number | null;
  currency: string;
  priceOnRequest: boolean;
  agentId: string;
  agent?: UserSummary;
  images?: PropertyImage[];
  urbanDetails?: PropertyUrbanDetails | null;
  ruralDetails?: PropertyRuralDetails | null;
  createdAt: Date;
  updatedAt: Date;
}

// Lightweight version for listing cards
export type PropertyCard = Pick<
  Property,
  | "id"
  | "code"
  | "slug"
  | "title"
  | "segment"
  | "propertyType"
  | "operationType"
  | "publishStatus"
  | "featured"
  | "department"
  | "locality"
  | "price"
  | "currency"
  | "priceOnRequest"
> & {
  coverImage: PropertyImage | null;
  urbanDetails: Pick<PropertyUrbanDetails, "bedrooms" | "bathrooms" | "areaBuiltM2"> | null;
  ruralDetails: Pick<PropertyRuralDetails, "areaHectares"> | null;
};
