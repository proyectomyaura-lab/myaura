
"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

function formatoCLP(valor: string) {
    const digitos = valor.replace(/\D/g, "");
    if (!digitos) return "";

    return new Intl.NumberFormat("es-CL", {
        maximumFractionDigits: 0,
    }).format(Number(digitos));
}

export default function BasicFieldsShowcase() {
    const [mostrarPassword, setMostrarPassword] = useState(false);
    const [monto, setMonto] = useState("");
 

    return (
        <div className="grid max-w-4xl gap-6 md:grid-cols-2">
            <div className="space-y-2">
                <Label htmlFor="ds034">DS-034 · Texto</Label>
                <Input
                    id="ds034"
                    placeholder="Nombre de la Aura"
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="ds035">DS-035 · Correo electrónico</Label>
                <Input
                    id="ds035"
                    type="email"
                    autoComplete="email"
                    placeholder="correo@ejemplo.cl"
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="ds036">DS-036 · Contraseña</Label>
                <div className="relative">
                    <Input
                        id="ds036"
                        type={mostrarPassword ? "text" : "password"}
                        autoComplete="new-password"
                        placeholder="Ingresa una contraseña"
                        className="pr-12"
                    />
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute right-0 top-0 h-full"
                        aria-label={
                            mostrarPassword
                                ? "Ocultar contraseña"
                                : "Mostrar contraseña"
                        }
                        aria-pressed={mostrarPassword}
                        onClick={() => setMostrarPassword(!mostrarPassword)}
                    >
                        {mostrarPassword ? <EyeOff /> : <Eye />}
                    </Button>
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="ds037">DS-037 · Número</Label>
                <Input
                    id="ds037"
                    type="number"
                    inputMode="numeric"
                    min="0"
                    step="1"
                    placeholder="Ej. 100"
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="ds038">DS-038 · Monto CLP</Label>
                <div className="relative">
                    <span
                        aria-hidden="true"
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground"
                    >
                        $
                    </span>
                    <Input
                        id="ds038"
                        type="text"
                        inputMode="numeric"
                        className="pl-8"
                        placeholder="0"
                        value={formatoCLP(monto)}
                        onChange={(e) =>
                            setMonto(e.target.value.replace(/\D/g, ""))
                        }
                    />
                </div>
                <p className="text-xs text-muted-foreground">
                    Valor interno: {monto || "0"} CLP, sin decimales.
                </p>
            </div>

          

            <div className="space-y-2">
                <Label htmlFor="ds040">DS-040 · URL</Label>
                <Input
                    id="ds040"
                    type="url"
                    inputMode="url"
                    placeholder="https://ejemplo.cl"
                />
            </div>

            <div className="space-y-2 md:col-span-2">
                <Label htmlFor="ds041">DS-041 · Texto multilínea</Label>
                <Textarea
                    id="ds041"
                    rows={4}
                    placeholder="Escribe una descripción..."
                />
            </div>
        </div>
    );
}
