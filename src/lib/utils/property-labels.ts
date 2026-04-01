import type { PropertyType, PropertySegment, OperationType, RuralUseType } from "@/types/property";

export const PROPERTY_TYPE_LABELS: Record<PropertyType, string> = {
  HOUSE: "Casa",
  APARTMENT: "Apartamento",
  URBAN_LAND: "Terreno",
  COMMERCIAL: "Local comercial",
  OFFICE: "Oficina",
  WAREHOUSE: "Galpón",
  FARM_AGRICULTURAL: "Estancia agrícola",
  FARM_LIVESTOCK: "Estancia ganadera",
  FARM_MIXED: "Estancia mixta",
  FARM_FORESTRY: "Estancia forestal",
  FARM_DAIRY: "Tambo",
  FARM_RICE: "Arrocera",
  CHACRA: "Chacra",
  RURAL_FRACTION: "Fracción rural",
  QUINTA: "Quinta",
  MIXED_ESTABLISHMENT: "Establecimiento mixto",
};

export const OPERATION_TYPE_LABELS: Record<OperationType, string> = {
  SALE: "Venta",
  RENT: "Alquiler",
};

export const SEGMENT_LABELS: Record<PropertySegment, string> = {
  URBAN: "Urbano",
  RURAL: "Rural",
};

export const RURAL_USE_LABELS: Record<RuralUseType, string> = {
  AGRICULTURAL: "Agrícola",
  LIVESTOCK: "Ganadero",
  MIXED: "Mixto",
  FORESTRY: "Forestal",
  DAIRY: "Lechero",
  RICE: "Arrocero",
  INTENSIVE: "Intensivo",
  RECREATIONAL: "Recreacional",
  TOURISM: "Turístico",
};

export const URBAN_PROPERTY_TYPES: PropertyType[] = [
  "HOUSE",
  "APARTMENT",
  "URBAN_LAND",
  "COMMERCIAL",
  "OFFICE",
  "WAREHOUSE",
];

export const RURAL_PROPERTY_TYPES: PropertyType[] = [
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
];

export const URUGUAY_DEPARTMENTS = [
  "Artigas",
  "Canelones",
  "Cerro Largo",
  "Colonia",
  "Durazno",
  "Flores",
  "Florida",
  "Lavalleja",
  "Maldonado",
  "Montevideo",
  "Paysandú",
  "Río Negro",
  "Rivera",
  "Rocha",
  "Salto",
  "San José",
  "Soriano",
  "Tacuarembó",
  "Treinta y Tres",
] as const;

export type UruguayDepartment = (typeof URUGUAY_DEPARTMENTS)[number];
