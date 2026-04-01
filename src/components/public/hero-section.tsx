import Link from "next/link";

const VALUE_PROPS = [
  {
    label: "Propiedades verificadas",
    description: "Cada propiedad es revisada y validada antes de publicarse.",
  },
  {
    label: "Urbano y rural",
    description: "Casas, apartamentos, estancias y campos en todo el país.",
  },
  {
    label: "Atención personalizada",
    description: "Asesores especializados para acompañarte en cada etapa.",
  },
] as const;

export function HeroSection() {
  return (
    <section className="bg-white">
      {/* Hero */}
      <div className="relative overflow-hidden bg-neutral-900">
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-800 to-neutral-950" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-neutral-400">
              Uruguay — Propiedades inmobiliarias
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Encontrá la propiedad
              <br />
              <span className="text-neutral-300">que estás buscando</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-neutral-400 max-w-xl">
              Propiedades urbanas y rurales en todo Uruguay. Ventas y
              alquileres con asesoramiento profesional.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/propiedades?operationType=SALE"
                className="inline-flex items-center rounded-md bg-white px-6 py-3 text-sm font-semibold text-neutral-900 shadow-sm transition-colors hover:bg-neutral-100"
              >
                Ver propiedades en venta
              </Link>
              <Link
                href="/propiedades?operationType=RENT"
                className="inline-flex items-center rounded-md border border-neutral-600 px-6 py-3 text-sm font-semibold text-neutral-300 transition-colors hover:border-neutral-400 hover:text-white"
              >
                Ver en alquiler
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Value props */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {VALUE_PROPS.map(({ label, description }) => (
            <div
              key={label}
              className="rounded-xl border border-neutral-100 bg-neutral-50 p-6"
            >
              <p className="text-sm font-semibold text-neutral-900">{label}</p>
              <p className="mt-1 text-sm text-neutral-500">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
