import type { LeadStatus } from "@/types/lead";
import type { PublishStatus } from "@/types/property";

type BadgeVariant =
  | "default"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "neutral";

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-gray-100 text-gray-800",
  success: "bg-green-100 text-green-800",
  warning: "bg-yellow-100 text-yellow-800",
  danger: "bg-red-100 text-red-800",
  info: "bg-blue-100 text-blue-800",
  neutral: "bg-gray-50 text-gray-600 border border-gray-200",
};

function Badge({ label, variant = "default", className = "" }: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variantClasses[variant],
        className,
      ].join(" ")}
    >
      {label}
    </span>
  );
}

// -- Convenience: lead status badge --

const leadStatusVariant: Record<LeadStatus, BadgeVariant> = {
  NEW: "default",        // gris — no actuado aún
  CONTACTED: "info",     // azul — primer contacto positivo
  VISIT_SCHEDULED: "warning", // amarillo — visita pendiente
  INTERESTED: "success", // verde — lead calificado
  CLOSED: "neutral",     // gris suave — cerrado
  DISCARDED: "danger",   // rojo — descartado
};

const leadStatusLabel: Record<LeadStatus, string> = {
  NEW: "Nuevo",
  CONTACTED: "Contactado",
  VISIT_SCHEDULED: "Visita agendada",
  INTERESTED: "Interesado",
  CLOSED: "Cerrado",
  DISCARDED: "Descartado",
};

function LeadStatusBadge({ status }: { status: LeadStatus }) {
  return (
    <Badge
      label={leadStatusLabel[status]}
      variant={leadStatusVariant[status]}
    />
  );
}

// -- Convenience: publish status badge --

const publishStatusVariant: Record<PublishStatus, BadgeVariant> = {
  DRAFT: "neutral",
  PUBLISHED: "success",
  ARCHIVED: "warning",
};

const publishStatusLabel: Record<PublishStatus, string> = {
  DRAFT: "Borrador",
  PUBLISHED: "Publicada",
  ARCHIVED: "Archivada",
};

function PublishStatusBadge({ status }: { status: PublishStatus }) {
  return (
    <Badge
      label={publishStatusLabel[status]}
      variant={publishStatusVariant[status]}
    />
  );
}

export { Badge, LeadStatusBadge, PublishStatusBadge };
export type { BadgeProps, BadgeVariant };
