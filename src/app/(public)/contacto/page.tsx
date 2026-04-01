import type { Metadata } from "next";
import { ContactForm } from "@/components/public/contact-form";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contactá con nuestros asesores inmobiliarios en Uruguay. Consultas sobre ventas, alquileres y propiedades rurales.",
};

export default function ContactoPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-neutral-900">Contacto</h1>
        <p className="mt-2 text-sm text-neutral-500">
          Completá el formulario y un asesor se pondrá en contacto a la brevedad.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_280px]">
        {/* Functional form */}
        <ContactForm />

        {/* Sidebar */}
        <div className="space-y-4">
          <div className="rounded-xl border border-neutral-200 bg-white p-5 space-y-3">
            <p className="text-sm font-semibold text-neutral-900">
              Horario de atención
            </p>
            <div className="text-xs text-neutral-600 space-y-1">
              <p>Lunes a viernes: 9:00 – 18:00</p>
              <p>Sábados: 9:00 – 13:00</p>
            </div>
          </div>
          <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-5">
            <p className="text-xs text-neutral-500">
              También podés explorar nuestro{" "}
              <a
                href="/propiedades"
                className="text-neutral-900 underline underline-offset-4 hover:no-underline"
              >
                listado de propiedades
              </a>{" "}
              y consultar directamente desde cada ficha.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

