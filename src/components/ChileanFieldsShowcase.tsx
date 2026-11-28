
"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function formatearRut(valor: string) {
  const limpio = valor
    .replace(/[^0-9kK]/g, "")
    .toUpperCase()
    .slice(0, 9);

  if (limpio.length <= 1) return limpio;

  const cuerpo = limpio.slice(0, -1);
  const dv = limpio.slice(-1);

  const cuerpoFormateado = cuerpo.replace(
    /\B(?=(\d{3})+(?!\d))/g,
    "."
  );

  return `${cuerpoFormateado}-${dv}`;
}

function validarRut(valor: string) {
  const limpio = valor
    .replace(/[.\-]/g, "")
    .toUpperCase();

  if (!/^\d{1,8}[\dK]$/.test(limpio)) {
    return false;
  }

  const cuerpo = limpio.slice(0, -1);
  const dvIngresado = limpio.slice(-1);

  let suma = 0;
  let multiplicador = 2;

  for (let i = cuerpo.length - 1; i >= 0; i--) {
    suma += Number(cuerpo[i]) * multiplicador;
    multiplicador =
      multiplicador === 7 ? 2 : multiplicador + 1;
  }

  const resultado = 11 - (suma % 11);

  const dvCalculado =
    resultado === 11
      ? "0"
      : resultado === 10
        ? "K"
        : String(resultado);

  return dvIngresado === dvCalculado;
}

export default function ChileanFieldsShowcase() {
  const [telefono, setTelefono] = useState("");
  const [telefonoTocado, setTelefonoTocado] = useState(false);

  const [rut, setRut] = useState("");
  const [rutTocado, setRutTocado] = useState(false);

  const telefonoValido = /^9\d{8}$/.test(telefono);
  const rutValido = validarRut(rut);

  return (
    <div className="grid max-w-4xl gap-6 md:grid-cols-2">
      <div className="space-y-2">
        <Label htmlFor="ds039-validado">
          DS-039 · Teléfono móvil chileno
        </Label>

        <div className="flex gap-2">
          <div className="flex h-9 shrink-0 items-center rounded-md border border-input bg-muted px-3 text-sm">
            +56
          </div>

          <Input
            id="ds039-validado"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="912345678"
            maxLength={9}
            value={telefono}
            onChange={(e) =>
              setTelefono(
                e.target.value.replace(/\D/g, "").slice(0, 9)
              )
            }
            onBlur={() => setTelefonoTocado(true)}
            aria-invalid={
              telefonoTocado &&
              telefono.length > 0 &&
              !telefonoValido
            }
          />
        </div>

        {telefonoTocado &&
        telefono.length > 0 &&
        !telefonoValido ? (
          <p className="text-sm text-destructive" role="alert">
            Ingresa 9 dígitos, comenzando con 9.
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            Número móvil chileno: +56 9 XXXX XXXX.
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="ds-rut">
          RUT chileno
        </Label>

        <Input
          id="ds-rut"
          type="text"
          inputMode="text"
          autoComplete="off"
          placeholder="12.345.678-5"
          value={rut}
          onChange={(e) =>
            setRut(formatearRut(e.target.value))
          }
          onBlur={() => setRutTocado(true)}
          aria-invalid={
            rutTocado && rut.length > 0 && !rutValido
          }
        />

        {rutTocado && rut.length > 0 ? (
          <p
            className={
              rutValido
                ? "text-sm text-muted-foreground"
                : "text-sm text-destructive"
            }
            role="status"
          >
            {rutValido
              ? "RUT válido."
              : "RUT inválido. Revisa el dígito verificador."}
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            Formato automático y validación módulo 11.
          </p>
        )}
      </div>
    </div>
  );
}
