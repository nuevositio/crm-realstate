"use client";

import { useState, useTransition, useRef } from "react";
import { addLeadNoteAction } from "@/app/dashboard/leads/actions";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

interface Props {
  leadId: string;
}

export function LeadNoteForm({ leadId }: Props) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const content = textareaRef.current?.value.trim() ?? "";
    if (!content) return;

    setError(null);
    startTransition(async () => {
      const result = await addLeadNoteAction(leadId, content);
      if (result.error) {
        setError(result.error);
      } else {
        if (textareaRef.current) textareaRef.current.value = "";
      }
    });
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 space-y-3">
      <h3 className="text-sm font-semibold text-gray-900">Agregar nota</h3>
      <form onSubmit={handleSubmit} className="space-y-3">
        <Textarea
          ref={textareaRef}
          rows={3}
          placeholder="Escribí una nota interna..."
          disabled={isPending}
          maxLength={2000}
          error={error ?? undefined}
        />
        <Button type="submit" isLoading={isPending} className="w-full">
          Guardar nota
        </Button>
      </form>
    </div>
  );
}
