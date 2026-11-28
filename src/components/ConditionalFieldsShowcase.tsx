
"use client";

import { useState } from "react";
import { AuraConditionalField } from "@/components/AuraConditionalField";
import { AuraFieldMessage } from "@/components/AuraFieldMessage";
import {
  evaluateConditionalRule,
  type AuraConditionalRule,
} from "@/lib/aura-conditional-rules";

type FormValues = {
  type: "" | "PERSON" | "PET";
  birthDate: string;
  species: string;
  allergies: "" | "YES" | "NO";
  allergyNotes: string;
};

const rules: Record<
  "birthDate" | "species" | "allergies" | "allergyNotes",
  AuraConditionalRule<FormValues>
> = {
  birthDate: {
    visible: (v) => v.type === "PERSON",
    required: (v) => v.type === "PERSON",
  },
  species: {
    visible: (v) => v.type === "PET",
    required: (v) => v.type === "PET",
  },
  allergies: {
    visible: (v) => v.type === "PERSON",
    required: (v) => v.type === "PERSON",
  },
  allergyNotes: {
    visible: (v) => v.type === "PERSON",
    required: (v) =>
      v.type === "PERSON" && v.allergies === "YES",
  },
};

const initialValues: FormValues = {
  type: "",
  birthDate: "",
  species: "",
  allergies: "",
  allergyNotes: "",
};

export default function ConditionalFieldsShowcase() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);

  function update<K extends keyof FormValues>(
    key: K,
    value: FormValues[K]
  ) {
    setValues((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => ({ ...previous, [key]: "" }));
    setSaved(false);
  }

  function handleSubmit() {
    const nextErrors: Record<string, string> = {};

    if (!values.type) {
      nextErrors.type = "Selecciona el tipo de beneficiario.";
    }

    const labels = {
      birthDate: "Ingresa la fecha de nacimiento.",
      species: "Selecciona la especie.",
      allergies: "Indica si tiene alergias.",
      allergyNotes: "Describe las alergias.",
    };

    for (const key of Object.keys(rules) as Array<keyof typeof rules>) {
      const state = evaluateConditionalRule(rules[key], values);

      if (state.required && !values[key].trim()) {
        nextErrors[key] = labels[key];
      }
    }

    setErrors(nextErrors);
    setSaved(Object.keys(nextErrors).length === 0);
  }

  const birthDate = evaluateConditionalRule(rules.birthDate, values);
  const species = evaluateConditionalRule(rules.species, values);
  const allergies = evaluateConditionalRule(rules.allergies, values);
  const allergyNotes = evaluateConditionalRule(rules.allergyNotes, values);

  const inputClass =
    "h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50";

  return (
    <div className="max-w-lg space-y-5">
      <div className="space-y-2">
        <label htmlFor="conditional-type" className="text-sm font-medium">
          Tipo de beneficiario *
        </label>
        <select
          id="conditional-type"
          className={inputClass}
          value={values.type}
          onChange={(event) =>
            update("type", event.target.value as FormValues["type"])
          }
        >
          <option value="">Seleccionar...</option>
          <option value="PERSON">Persona</option>
          <option value="PET">Mascota</option>
        </select>
        {errors.type && (
          <AuraFieldMessage variant="error">{errors.type}</AuraFieldMessage>
        )}
      </div>

      <AuraConditionalField when={birthDate.visible}>
        <div className="space-y-2">
          <label htmlFor="conditional-birth" className="text-sm font-medium">
            Fecha de nacimiento {birthDate.required && "*"}
          </label>
          <input
            id="conditional-birth"
            type="date"
            className={inputClass}
            value={values.birthDate}
            onChange={(event) => update("birthDate", event.target.value)}
          />
          {errors.birthDate && (
            <AuraFieldMessage variant="error">
              {errors.birthDate}
            </AuraFieldMessage>
          )}
        </div>
      </AuraConditionalField>

      <AuraConditionalField when={species.visible}>
        <div className="space-y-2">
          <label htmlFor="conditional-species" className="text-sm font-medium">
            Especie {species.required && "*"}
          </label>
          <select
            id="conditional-species"
            className={inputClass}
            value={values.species}
            onChange={(event) => update("species", event.target.value)}
          >
            <option value="">Seleccionar...</option>
            <option value="DOG">Perro</option>
            <option value="CAT">Gato</option>
            <option value="OTHER">Otra</option>
          </select>
          {errors.species && (
            <AuraFieldMessage variant="error">
              {errors.species}
            </AuraFieldMessage>
          )}
        </div>
      </AuraConditionalField>

      <AuraConditionalField when={allergies.visible}>
        <div className="space-y-2">
          <label htmlFor="conditional-allergies" className="text-sm font-medium">
            ¿Tiene alergias conocidas? {allergies.required && "*"}
          </label>
          <select
            id="conditional-allergies"
            className={inputClass}
            value={values.allergies}
            onChange={(event) =>
              update(
                "allergies",
                event.target.value as FormValues["allergies"]
              )
            }
          >
            <option value="">Seleccionar...</option>
            <option value="YES">Sí</option>
            <option value="NO">No</option>
          </select>
          {errors.allergies && (
            <AuraFieldMessage variant="error">
              {errors.allergies}
            </AuraFieldMessage>
          )}
        </div>
      </AuraConditionalField>

      <AuraConditionalField when={allergyNotes.visible}>
        <div className="space-y-2">
          <label htmlFor="conditional-notes" className="text-sm font-medium">
            Notas de alergias {allergyNotes.required && "*"}
          </label>
          <textarea
            id="conditional-notes"
            rows={3}
            className={`${inputClass} h-auto py-2`}
            value={values.allergyNotes}
            onChange={(event) =>
              update("allergyNotes", event.target.value)
            }
            placeholder="Describe las alergias conocidas..."
          />
          {errors.allergyNotes && (
            <AuraFieldMessage variant="error">
              {errors.allergyNotes}
            </AuraFieldMessage>
          )}
        </div>
      </AuraConditionalField>

      <button
        type="button"
        onClick={handleSubmit}
        className="h-10 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground"
      >
        Validar formulario
      </button>

      {saved && (
        <AuraFieldMessage variant="success">
          Validación correcta. Demostración sin guardado en base de datos.
        </AuraFieldMessage>
      )}
    </div>
  );
}
