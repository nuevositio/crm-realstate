import { z } from "zod";

// ---------------------------------------------------------------------------
// Shared sub-schemas
// ---------------------------------------------------------------------------

const ruralUseEnum = z.enum([
  "AGRICULTURAL",
  "LIVESTOCK",
  "MIXED",
  "FORESTRY",
  "DAIRY",
  "RICE",
  "INTENSIVE",
  "RECREATIONAL",
  "TOURISM",
]);

const urbanDetailsSchema = z.object({
  bedrooms: z.number().int().nonnegative().optional().nullable(),
  bathrooms: z.number().int().nonnegative().optional().nullable(),
  garages: z.number().int().nonnegative().optional().nullable(),
  areaBuiltM2: z.number().positive().optional().nullable(),
  areaTotalM2: z.number().positive().optional().nullable(),
  floors: z.number().int().positive().optional().nullable(),
  expenses: z.number().nonnegative().optional().nullable(),
  expensesCurrency: z.string().length(3).optional().nullable(),
  hasElevator: z.boolean().default(false),
  hasPool: z.boolean().default(false),
  hasGarden: z.boolean().default(false),
  hasStorageRoom: z.boolean().default(false),
  hasLaundry: z.boolean().default(false),
  hasSecurity: z.boolean().default(false),
  hasGym: z.boolean().default(false),
  allowsPets: z.boolean().default(false),
  age: z.number().int().nonnegative().optional().nullable(),
  condition: z.string().max(100).optional().nullable(),
  heatingType: z.string().max(100).optional().nullable(),
});

const ruralDetailsSchema = z.object({
  areaHectares: z.number().positive({ message: "Las hectáreas son obligatorias" }),
  coneatIndex: z.number().min(0).max(300).optional().nullable(),
  primaryUse: ruralUseEnum,
  secondaryUse: ruralUseEnum.optional().nullable(),
  hasWater: z.boolean().default(false),
  waterNotes: z.string().max(500).optional().nullable(),
  hasElectricity: z.boolean().default(false),
  hasMainHouse: z.boolean().default(false),
  hasStaffHouse: z.boolean().default(false),
  hasShed: z.boolean().default(false),
  hasCorrals: z.boolean().default(false),
  hasLoadingDock: z.boolean().default(false),
  hasFencing: z.boolean().default(false),
  hasInternalRoads: z.boolean().default(false),
  hasStreamOrRiver: z.boolean().default(false),
  hasNativeForest: z.boolean().default(false),
  forestedAreaHectares: z.number().nonnegative().optional().nullable(),
  forestryPriority: z.boolean().default(false),
  improvementsNotes: z.string().max(2000).optional().nullable(),
  soilNotes: z.string().max(2000).optional().nullable(),
  infrastructureNotes: z.string().max(2000).optional().nullable(),
});

// ---------------------------------------------------------------------------
// Create property schema
// ---------------------------------------------------------------------------

// Base schema without refinements — allows .partial() for update schema.
const propertyBaseSchema = z.object({
  title: z.string().min(5, "El título debe tener al menos 5 caracteres").max(200),
  description: z.string().max(5000).optional().nullable(),
  segment: z.enum(["URBAN", "RURAL"]),
  propertyType: z.enum([
    "HOUSE",
    "APARTMENT",
    "URBAN_LAND",
    "COMMERCIAL",
    "OFFICE",
    "WAREHOUSE",
    "FARM_AGRICULTURAL",
    "FARM_LIVESTOCK",
    "FARM_MIXED",
    "FARM_FORESTRY",
    "FARM_DAIRY",
    "FARM_RICE",
    "CHACRA",
    "RURAL_FRACTION",
    "QUINTA",
    "MIXED_ESTABLISHMENT",
  ]),
  operationType: z.enum(["SALE", "RENT", "LEASE"]),
  publishStatus: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).default("DRAFT"),
  featured: z.boolean().default(false),
  department: z.string().min(1, "El departamento es obligatorio").max(100),
  locality: z.string().min(1, "La localidad es obligatoria").max(100),
  addressText: z.string().max(200).optional().nullable(),
  neighborhood: z.string().max(100).optional().nullable(),
  latitude: z.number().min(-90).max(90).optional().nullable(),
  longitude: z.number().min(-180).max(180).optional().nullable(),
  price: z.number().positive().optional().nullable(),
  currency: z.string().length(3).default("USD"),
  priceOnRequest: z.boolean().default(false),
  urbanDetails: urbanDetailsSchema.optional(),
  ruralDetails: ruralDetailsSchema.optional(),
});

export const createPropertySchema = propertyBaseSchema.refine(
  (data) => {
    if (data.segment === "RURAL") return !!data.ruralDetails;
    return true;
  },
  {
    message: "Los detalles rurales son obligatorios para propiedades rurales",
    path: ["ruralDetails"],
  }
);

export const updatePropertySchema = propertyBaseSchema.partial().extend({
  id: z.string().cuid(),
});

export type CreatePropertyInput = z.infer<typeof createPropertySchema>;
export type UpdatePropertyInput = z.infer<typeof updatePropertySchema>;
