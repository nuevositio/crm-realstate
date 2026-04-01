import type { Metadata } from "next";
import Link from "next/link";
import { HeroSection } from "@/components/public/hero-section";
import { PropertyGrid } from "@/components/public/property-grid";
import { getFeaturedProperties } from "@/services/properties/get-featured-properties";

export const metadata: Metadata = {
  title: "Inicio — Propiedades urbanas y rurales en Uruguay",
  description:
    "Encontrá propiedades urbanas y rurales en Uruguay. Casas, apartamentos, estancias y campos en todo el país.",
};

export default async function HomePage() {
  const featuredProperties = await getFeaturedProperties(6);

  return (
    <>
      <HeroSection />

      {/* Featured properties */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-neutral-900">
              {featuredProperties.length > 0
                ? "Propiedades destacadas"
                : "Propiedades recientes"}
            </h2>
            <p className="mt-1 text-sm text-neutral-500">
              Una selección de las mejores oportunidades del mercado.
            </p>
          </div>
          <Link
            href="/propiedades"
            className="shrink-0 text-sm font-medium text-neutral-900 underline-offset-4 hover:underline"
          >
            Ver todas →
          </Link>
        </div>

        <PropertyGrid
          properties={featuredProperties}
          emptyMessage="No hay propiedades disponibles por el momento."
        />

        {featuredProperties.length > 0 && (
          <div className="mt-10 text-center">
            <Link
              href="/propiedades"
              className="inline-flex items-center rounded-md border border-neutral-300 px-6 py-3 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50"
            >
              Ver todas las propiedades
            </Link>
          </div>
        )}
      </section>

      {/* Institutional / CTA */}
      <section className="border-t border-neutral-100 bg-neutral-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold text-neutral-900">
              ¿Tenés una propiedad para vender o alquilar?
            </h2>
            <p className="mt-4 text-neutral-600">
              Trabajamos con propiedades urbanas y rurales en todo Uruguay.
              Contactanos para tasar tu propiedad sin compromiso.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/contacto"
                className="inline-flex items-center rounded-md bg-neutral-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-700"
              >
                Contactar asesores
              </Link>
              <Link
                href="/propiedades"
                className="inline-flex items-center rounded-md border border-neutral-300 px-6 py-3 text-sm font-semibold text-neutral-700 transition-colors hover:bg-white"
              >
                Explorar propiedades
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
