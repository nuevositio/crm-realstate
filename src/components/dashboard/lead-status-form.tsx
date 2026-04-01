"use client";

import { useState, useTransition } from "react";
import type { LeadStatus } from "@/types/lead";
import { Select } from "@/components/ui/select";
import { updateLeadStatusAction } from "@/app/dashboard/leads/actions";

const STATUS_OPTIONS = [
  { value: "NEW", label: "Nuevo" },
  { value: "CONTACTED", label: "Contactado" },
  { value: "VISIT_SCHEDULED", label: "Visita programada" },
  { value: "INTERESTED", label: "Interesado" },
  { value: "CLOSED", label: "Cerrado" },
  { value: "DISCARDED", label: "Descartado" },
];

interface Props {
  leadId: string;
  currentStatus: LeadStatus;
}

export function LeadStatusForm({ leadId, currentStatus }: Props) {
  const [isPending, startTransition] = useTransition();
  const [selected, setSelected] = useState<LeadStatus>(currentStatus);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  function handleChange(value: LeadStatus) {
    setSelected(value);
    setError(null);
    setSaved(false);
    startTransition(async () => {
      const result = await updateLeadStatusAction(leadId, value);
      if (result.error) {
        setError(result.error);
      } else {
        setSaved(true);
      }
    });
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 space-y-3">
      <h3 className="text-sm font-semibold text-gray-900">Estado del lead</h3>

      <Select
        options={STATUS_OPTIONS}
        value={selected}
        onChange={(e) => handleChange(e.target.value as LeadStatus)}
        disabled={isPending}
        error={error ?? undefined}
      />

      {isPending && <p className="text-xs text-gray-400">Guardando...</p>}
      {!isPending && saved && (
        <p className="text-xs text-green-600">Estado actualizado.</p>
      )}
    </div>
  );
}

