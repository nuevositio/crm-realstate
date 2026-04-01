"use client";

import { useState, useTransition } from "react";
import type { UserSummary } from "@/types/user";
import { Select } from "@/components/ui/select";
import { assignLeadAgentAction } from "@/app/dashboard/leads/actions";

interface Props {
  leadId: string;
  currentAgentId: string | null;
  agents: UserSummary[];
}

export function LeadAssignmentForm({ leadId, currentAgentId, agents }: Props) {
  const [isPending, startTransition] = useTransition();
  const [selected, setSelected] = useState<string>(currentAgentId ?? "");
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const options = [
    { value: "", label: "Sin asignar" },
    ...agents.map((a) => ({ value: a.id, label: a.fullName })),
  ];

  function handleChange(value: string) {
    setSelected(value);
    setError(null);
    setSaved(false);
    const agentId = value === "" ? null : value;
    startTransition(async () => {
      const result = await assignLeadAgentAction(leadId, agentId);
      if (result.error) {
        setError(result.error);
      } else {
        setSaved(true);
      }
    });
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 space-y-3">
      <h3 className="text-sm font-semibold text-gray-900">Agente asignado</h3>

      <Select
        options={options}
        value={selected}
        onChange={(e) => handleChange(e.target.value)}
        disabled={isPending}
        error={error ?? undefined}
      />

      {isPending && <p className="text-xs text-gray-400">Guardando...</p>}
      {!isPending && saved && (
        <p className="text-xs text-green-600">Agente actualizado.</p>
      )}
    </div>
  );
}
