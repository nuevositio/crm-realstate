import Link from "next/link";
import { getProperties } from "@/services/properties/get-properties";
import { PropertyTable } from "@/components/dashboard/property-table";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Propiedades | Dashboard" };

export default async function PropertiesPage() {
  const { properties, total } = await getProperties({ pageSize: 50 });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Propiedades</h1>
          <p className="text-sm text-gray-500 mt-0.5">{total} propiedades en total</p>
        </div>
        <Link href="/dashboard/properties/new">
          <Button>+ Nueva propiedad</Button>
        </Link>
      </div>

      <PropertyTable properties={properties} />
    </div>
  );
}
