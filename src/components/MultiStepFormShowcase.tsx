
"use client";

import { useState } from "react";
import {
  AuraMultiStepForm,
  type AuraFormStep,
} from "@/components/AuraMultiStepForm";
import { AuraFieldMessage } from "@/components/AuraFieldMessage";

export default function MultiStepFormShowcase() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [completed, setCompleted] = useState(false);

  const inputClass =
    "h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50";

  const steps: AuraFormStep[] = [
    {
      id: "personal",
      title: "Datos generales",
      description: "Identifica al beneficiario.",
      validate: () => {
        if (!name.trim()) {
          setError("Debes ingresar un nombre.");
          return false;
        }
        setError("");
        return true;
      },
      content: (
        <div className="space-y-2">
          <label htmlFor="demo-step-name" className="text-sm font-medium">
            Nombre *
          </label>
          <input
            id="demo-step-name"
            className={inputClass}
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              setError("");
            }}
            placeholder="María González"
          />
          {error && <AuraFieldMessage variant="error">{error}</AuraFieldMessage>}
        </div>
      ),
    },
    {
      id: "contact",
      title: "Contacto",
      description: "Agrega un correo electrónico.",
      validate: () => {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          setError("Ingresa un correo electrónico válido.");
          return false;
        }
        setError("");
        return true;
      },
      content: (
        <div className="space-y-2">
          <label htmlFor="demo-step-email" className="text-sm font-medium">
            Correo electrónico *
          </label>
          <input
            id="demo-step-email"
            type="email"
            className={inputClass}
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setError("");
            }}
            placeholder="correo@ejemplo.cl"
          />
          {error && <AuraFieldMessage variant="error">{error}</AuraFieldMessage>}
        </div>
      ),
    },
    {
      id: "review",
      title: "Confirmación",
      description: "Revisa la información antes de finalizar.",
      content: (
        <div className="space-y-3 text-sm">
          <p><strong>Nombre:</strong> {name}</p>
          <p><strong>Correo:</strong> {email}</p>
          <div className="space-y-2">
            <label htmlFor="demo-step-notes" className="font-medium">
              Observaciones opcionales
            </label>
            <textarea
              id="demo-step-notes"
              rows={3}
              className={`${inputClass} h-auto py-2`}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Observaciones..."
            />
          </div>
        </div>
      ),
    },
  ];

  if (completed) {
    return (
      <div className="space-y-3">
        <AuraFieldMessage variant="success">
          Formulario de demostración completado correctamente.
        </AuraFieldMessage>
        <button
          type="button"
          onClick={() => {
            setName("");
            setEmail("");
            setNotes("");
            setError("");
            setCompleted(false);
          }}
          className="rounded-md border border-input px-4 py-2 text-sm"
        >
          Reiniciar demostración
        </button>
      </div>
    );
  }

  return (
    <AuraMultiStepForm
      steps={steps}
      onComplete={() => setCompleted(true)}
      completeLabel="Confirmar"
    />
  );
}
