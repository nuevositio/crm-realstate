import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getPublicPropertyBySlug } from "@/services/properties/get-public-property-by-slug";
import { PropertyGallery } from "@/components/public/property-gallery";
import { PropertySummary } from "@/components/public/property-summary";
import { UrbanPropertyDetails } from "@/components/public/urban-property-details";
import { RuralPropertyDetails } from "@/components/public/rural-property-details";
import { PropertyInquiryForm } from "@/components/public/property-inquiry-form";
import { PROPERTY_TYPE_LABELS } from "@/lib/utils/property-labels";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPublicPropertyBySlug(slug);

  if (!property) {
    return { title: "Propiedad no encontrada" };
  }

  return {
    title: property.title,
    description: property.description
      ? property.description.slice(0, 155)
      : `${PROPERTY_TYPE_LABELS[property.propertyType]} en ${property.locality}, ${property.department}.`,
  };
}

export default async function PropertyDetailPage({ params }: Props) {
  const { slug } = await params;
  const property = await getPublicPropertyBySlug(slug);

  if (!property) notFound();

  const { urbanDetails, ruralDetails, images, description } = property;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Back link */}
      <div className="mb-6">
        <Link
          href="/propiedades"
          className="text-sm text-neutral-500 hover:text-neutral-900 transition-colors"
        >
          ← Volver al listado
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_380px]">
        {/* Left column — gallery + details */}
        <div className="space-y-8">
          <PropertyGallery images={images} title={property.title} />

          {/* Description */}
          {description && (
            <section className="rounded-xl border border-neutral-200 bg-white p-6">
              <h2 className="mb-3 text-base font-semibold text-neutral-900">
                Descripción
              </h2>
              <p className="text-sm leading-relaxed text-neutral-700 whitespace-pre-line">
                {description}
              </p>
            </section>
          )}

          {/* Urban or Rural details */}
          {urbanDetails && (
            <section className="rounded-xl border border-neutral-200 bg-white p-6">
              <h2 className="mb-5 text-base font-semibold text-neutral-900">
                Detalles de la propiedad
              </h2>
              <UrbanPropertyDetails details={urbanDetails} />
            </section>
          )}

          {ruralDetails && (
            <section className="rounded-xl border border-neutral-200 bg-white p-6">
              <h2 className="mb-5 text-base font-semibold text-neutral-900">
                Detalles del campo
              </h2>
              <RuralPropertyDetails details={ruralDetails} />
            </section>
          )}
        </div>

        {/* Right column — summary + inquiry form */}
        <div className="lg:sticky lg:top-24 lg:self-start space-y-6">
          <PropertySummary property={property} />
          <PropertyInquiryForm
            propertyId={property.id}
            propertyTitle={property.title}
          />
        </div>
      </div>
    </div>
  );
}
