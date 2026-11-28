
"use client";

import { AuraReadOnlyField } from "@/components/AuraReadOnlyField";

export default function ReadOnlyFieldsShowcase() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <AuraReadOnlyField
        label="Nombre del beneficiario"
        value="María González"
        helperText="Dato informativo. Puedes seleccionar el texto manualmente."
      />

      <AuraReadOnlyField
        label="Código de token"
        value="ML-123-456"
        copyable
        helperText="Utiliza el botón para copiar el código."
      />
    </div>
  );
}
