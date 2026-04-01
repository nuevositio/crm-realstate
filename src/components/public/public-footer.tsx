import Link from "next/link";

export function PublicFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-200 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {/* Brand */}
          <div className="space-y-2">
            <p className="text-sm font-bold tracking-tight text-neutral-900">
              Inmobiliaria
            </p>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Propiedades urbanas y rurales en todo Uruguay.
              Asesoramiento profesional y personalizado.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Navegación
            </p>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Inicio" },
                { href: "/propiedades", label: "Propiedades" },
                { href: "/contacto", label: "Contacto" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Filters shortcuts */}
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Buscar por tipo
            </p>
            <ul className="space-y-2">
              {[
                { label: "Casas en venta", href: "/propiedades?operationType=SALE&segment=URBAN&propertyType=HOUSE" },
                { label: "Apartamentos", href: "/propiedades?segment=URBAN&propertyType=APARTMENT" },
                { label: "Estancias y campos", href: "/propiedades?segment=RURAL" },
                { label: "Alquileres", href: "/propiedades?operationType=RENT" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-neutral-200 pt-6 text-center">
          <p className="text-xs text-neutral-400">
            © {year} Inmobiliaria. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
