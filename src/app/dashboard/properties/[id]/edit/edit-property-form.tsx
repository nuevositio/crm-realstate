"use client";

import { PropertyForm } from "@/components/dashboard/property-form";
import { updatePropertyAction } from "@/app/dashboard/properties/actions";
import type { Property } from "@/types/property";
import type { UpdatePropertyInput } from "@/lib/validations/property";

interface Props {
  property: Property;
}

export function EditPropertyForm({ property }: Props) {
  const defaultValues: UpdatePropertyInput = {
    id: property.id,
    title: property.title,
    description: property.description ?? undefined,
    segment: property.segment,
    propertyType: property.propertyType,
    operationType: property.operationType,
    publishStatus: property.publishStatus,
    featured: property.featured,
    department: property.department,
    locality: property.locality,
    addressText: property.addressText ?? undefined,
    neighborhood: property.neighborhood ?? undefined,
    latitude: property.latitude ?? undefined,
    longitude: property.longitude ?? undefined,
    price: property.price ?? undefined,
    currency: property.currency,
    priceOnRequest: property.priceOnRequest,
    urbanDetails: property.urbanDetails
      ? {
          bedrooms: property.urbanDetails.bedrooms ?? undefined,
          bathrooms: property.urbanDetails.bathrooms ?? undefined,
          garages: property.urbanDetails.garages ?? undefined,
          areaBuiltM2: property.urbanDetails.areaBuiltM2 ?? undefined,
          areaTotalM2: property.urbanDetails.areaTotalM2 ?? undefined,
          floors: property.urbanDetails.floors ?? undefined,
          expenses: property.urbanDetails.expenses ?? undefined,
          expensesCurrency: property.urbanDetails.expensesCurrency ?? undefined,
          hasElevator: property.urbanDetails.hasElevator,
          hasPool: property.urbanDetails.hasPool,
          hasGarden: property.urbanDetails.hasGarden,
          hasStorageRoom: property.urbanDetails.hasStorageRoom,
          hasLaundry: property.urbanDetails.hasLaundry,
          hasSecurity: property.urbanDetails.hasSecurity,
          hasGym: property.urbanDetails.hasGym,
          allowsPets: property.urbanDetails.allowsPets,
          age: property.urbanDetails.age ?? undefined,
          condition: property.urbanDetails.condition ?? undefined,
          heatingType: property.urbanDetails.heatingType ?? undefined,
        }
      : undefined,
    ruralDetails: property.ruralDetails
      ? {
          areaHectares: property.ruralDetails.areaHectares,
          coneatIndex: property.ruralDetails.coneatIndex ?? undefined,
          primaryUse: property.ruralDetails.primaryUse,
          secondaryUse: property.ruralDetails.secondaryUse ?? undefined,
          hasWater: property.ruralDetails.hasWater,
          waterNotes: property.ruralDetails.waterNotes ?? undefined,
          hasElectricity: property.ruralDetails.hasElectricity,
          hasMainHouse: property.ruralDetails.hasMainHouse,
          hasStaffHouse: property.ruralDetails.hasStaffHouse,
          hasShed: property.ruralDetails.hasShed,
          hasCorrals: property.ruralDetails.hasCorrals,
          hasLoadingDock: property.ruralDetails.hasLoadingDock,
          hasFencing: property.ruralDetails.hasFencing,
          hasInternalRoads: property.ruralDetails.hasInternalRoads,
          hasStreamOrRiver: property.ruralDetails.hasStreamOrRiver,
          hasNativeForest: property.ruralDetails.hasNativeForest,
          forestedAreaHectares: property.ruralDetails.forestedAreaHectares ?? undefined,
          forestryPriority: property.ruralDetails.forestryPriority,
          improvementsNotes: property.ruralDetails.improvementsNotes ?? undefined,
          soilNotes: property.ruralDetails.soilNotes ?? undefined,
          infrastructureNotes: property.ruralDetails.infrastructureNotes ?? undefined,
        }
      : undefined,
  };

  return (
    <PropertyForm
      mode="edit"
      defaultValues={defaultValues}
      action={(data: UpdatePropertyInput) => updatePropertyAction(data)}
    />
  );
}
