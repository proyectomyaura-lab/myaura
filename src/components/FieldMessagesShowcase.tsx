
import { AuraFieldMessage } from "@/components/AuraFieldMessage";

export default function FieldMessagesShowcase() {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold">
          DS-060 · Mensajes de error y ayuda
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Mensajes reutilizables para orientar, advertir,
          informar errores y confirmar datos.
        </p>
      </div>

      <div className="grid max-w-3xl gap-6 sm:grid-cols-2">
        <AuraFieldMessage variant="help">
          Este nombre será visible al escanear tu Aura.
        </AuraFieldMessage>

        <AuraFieldMessage variant="error">
          Ingresa un correo electrónico válido.
        </AuraFieldMessage>

        <AuraFieldMessage variant="warning">
          Este cambio será visible públicamente.
        </AuraFieldMessage>

        <AuraFieldMessage variant="success">
          El dato ingresado es válido.
        </AuraFieldMessage>
      </div>
    </div>
  );
}
