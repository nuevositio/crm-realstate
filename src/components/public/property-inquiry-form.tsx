"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { createLeadAction } from "@/app/(public)/contacto/actions";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const schema = z.object({
  fullName: z.string().min(2, "El nombre debe tener al menos 2 caracteres").max(150),
  email: z.string().email("El correo no es válido"),
  phone: z
    .string()
    .regex(/^\+?[\d\s\-().]{6,20}$/, "Teléfono no válido")
    .optional()
    .or(z.literal("")),
  message: z.string().max(2000).optional(),
});

type FormValues = z.infer<typeof schema>;

interface Props {
  propertyId: string;
  propertyTitle?: string;
}

export function PropertyInquiryForm({ propertyId, propertyTitle }: Props) {
  const [isPending, startTransition] = useTransition();
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors }, reset } =
    useForm<FormValues>({ resolver: zodResolver(schema) });

  function onSubmit(values: FormValues) {
    setServerError(null);
    startTransition(async () => {
      const result = await createLeadAction({
        ...values,
        phone: values.phone || null,
        message: values.message || null,
        propertyId,
        source: "WEB_PROPERTY_FORM",
      });
      if (result.error) setServerError(result.error);
      else { setSuccess(true); reset(); }
    });
  }

  if (success) {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-5 text-center space-y-2">
        <p className="text-sm font-semibold text-green-800">¡Consulta enviada correctamente!</p>
        <p className="text-xs text-green-700">Un asesor se pondrá en contacto a la brevedad.</p>
        <button
          onClick={() => setSuccess(false)}
          className="mt-2 text-xs text-green-700 underline underline-offset-4 hover:no-underline"
        >
          Enviar otra consulta
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {propertyTitle && (
        <p className="text-xs text-neutral-500">
          Consulta sobre:{" "}
          <span className="font-medium text-neutral-700">{propertyTitle}</span>
        </p>
      )}
      <Input
        label="Nombre completo *"
        type="text"
        autoComplete="name"
        placeholder="Tu nombre"
        disabled={isPending}
        error={errors.fullName?.message}
        {...register("fullName")}
      />
      <Input
        label="Correo electrónico *"
        type="email"
        autoComplete="email"
        placeholder="correo@ejemplo.com"
        disabled={isPending}
        error={errors.email?.message}
        {...register("email")}
      />
      <Input
        label="Teléfono"
        type="tel"
        autoComplete="tel"
        placeholder="+598 99 000 000"
        disabled={isPending}
        error={errors.phone?.message}
        {...register("phone")}
      />
      <Textarea
        label="Mensaje"
        rows={3}
        placeholder="¿Qué querés saber sobre esta propiedad?"
        disabled={isPending}
        error={errors.message?.message}
        {...register("message")}
      />
      {serverError && (
        <p className="rounded-md bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
          {serverError}
        </p>
      )}
      <Button type="submit" isLoading={isPending} size="lg" className="w-full">
        Consultar ahora
      </Button>
      <p className="text-xs text-neutral-400 text-center">
        Tu información es confidencial y no será compartida con terceros.
      </p>
    </form>
  );
}
