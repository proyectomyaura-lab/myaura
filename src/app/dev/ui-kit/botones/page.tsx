
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import {
  Plus,
  ArrowRight,
  LoaderCircle,
  Pencil,
  Trash2,
  X,
  Check,
  QrCode,
  Wallet,
} from "lucide-react";
import LoadingButtonShowcase from "@/components/LoadingButtonShowcase";
import FloatingActionShowcase from "@/components/FloatingActionShowcase";
import SplitButtonShowcase from "@/components/SplitButtonShowcase";
import ButtonGroupShowcase from "@/components/ButtonGroupShowcase";
import CopyButtonShowcase from "@/components/CopyButtonShowcase";
import DownloadButtonShowcase from "@/components/DownloadButtonShowcase";
import BackCancelShowcase from "@/components/BackCancelShowcase";
import QuickActionShowcase from "@/components/QuickActionShowcase";

export default function BotonesPage() {
  return (
    <main className="min-h-screen bg-background px-6 py-12 text-foreground">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/dev/ui-kit"
          className="text-sm font-semibold text-primary hover:underline"
        >
          ← Volver al UI Kit
        </Link>

        <header className="mt-8 border-b border-border pb-8">
          <p className="text-sm font-semibold text-primary">
            AURA DESIGN SYSTEM
          </p>
          <h1 className="mt-3 text-3xl font-bold">
            02. Botones y acciones
          </h1>
          <p className="mt-3 text-muted-foreground">
            Variantes, tamaños, iconos y confirmaciones.
          </p>
        </header>

        <section className="space-y-8 py-10">
          <div>
            <h2 className="text-xl font-semibold">
              Variantes de botones
            </h2>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <Button>Principal</Button>
              <Button variant="secondary">Secundario</Button>
              <Button variant="outline">Contorno</Button>
              <Button variant="ghost">Discreto</Button>

              <ConfirmDialog
                trigger={
                  <Button variant="destructive">
                    Eliminar
                  </Button>
                }
                title="¿Eliminar este elemento?"
                description="Esta acción no se puede deshacer."
                confirmLabel="Eliminar"
                variant="destructive"
                onConfirm={() => { }}
              />

              <Button disabled>Deshabilitado</Button>
            </div>
          </div>

          <div className="space-y-4 border-t pt-6">
            <h3 className="text-lg font-semibold">
              Tamaños de botones
            </h3>

            <div className="flex flex-wrap items-center gap-4">
              <Button size="sm">Pequeño</Button>
              <Button size="default">Normal</Button>
              <Button size="lg">Grande</Button>
            </div>
          </div>

          <div className="space-y-4 border-t pt-6">
            <h3 className="text-lg font-semibold">
              Botones con iconos y carga
            </h3>

            <div className="flex flex-wrap items-center gap-4">
              <Button>
                <Plus />
                Crear Aura
              </Button>

              <Button>
                Continuar
                <ArrowRight />
              </Button>

              <Button disabled>
                <LoaderCircle className="animate-spin" />
                Procesando...
              </Button>
            </div>
          </div>

          <div className="space-y-4 border-t pt-6">
            <h3 className="text-lg font-semibold">
              Botones de solo icono
            </h3>

            <div className="space-y-4 border-t pt-6">
              <h3 className="text-lg font-semibold">
                DS-022 · Botón con indicador de carga
              </h3>

              <p className="text-sm text-muted-foreground">
                Prueba interactiva de una operación con estados normal,
                procesando y completado.
              </p>

              <LoadingButtonShowcase />
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Button size="icon" aria-label="Editar">
                <Pencil />
              </Button>

              <ConfirmDialog
                trigger={
                  <Button
                    size="icon"
                    variant="destructive"
                    aria-label="Eliminar"
                  >
                    <Trash2 />
                  </Button>
                }
                title="¿Eliminar este elemento?"
                description="Esta acción no se puede deshacer."
                confirmLabel="Eliminar"
                variant="destructive"
                onConfirm={() => { }}
              />

              <Button
                size="icon"
                variant="outline"
                aria-label="Cerrar"
              >
                <X />
              </Button>
            </div>
          </div>

          <div className="space-y-3 border-t pt-6">
            <h3 className="text-lg font-semibold">
              Botón adaptable
            </h3>

            <div className="space-y-4 border-t pt-6">
              <h3 className="text-lg font-semibold">
                DS-023 · Botón de ancho completo
              </h3>

              <p className="text-sm text-muted-foreground">
                Comparación entre botones de ancho completo y ancho
                limitado por un contenedor.
              </p>

              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="text-sm font-medium">
                    Ancho completo del contenedor
                  </p>

                  <Button className="w-full">
                    Continuar
                  </Button>
                </div>

                <div className="space-y-2">
                  <p className="text-sm font-medium">
                    Ancho completo con límite máximo de 384 px
                  </p>

                  <Button className="w-full max-w-sm">
                    Activar mi Aura
                  </Button>
                </div>

                <div className="space-y-2">
                  <p className="text-sm font-medium">
                    Ancho completo en un contenedor pequeño
                  </p>

                  <div className="w-full max-w-xs rounded-xl border border-dashed border-border p-4">
                    <Button className="w-full">
                      Guardar cambios
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <Button
              size="lg"
              className="h-16 w-full max-w-sm text-base"
            >
              Activar mi Aura
            </Button>

            <p className="text-sm text-muted-foreground">
              Ancho completo en celular y máximo de 384 px
              en pantallas grandes.
            </p>
          </div>

          <div className="space-y-4 border-t pt-6">
            <h3 className="text-lg font-semibold">
              Modales de confirmación
            </h3>

            <div className="flex flex-wrap gap-4">
              <ConfirmDialog
                trigger={
                  <Button variant="destructive">
                    <Trash2 />
                    Eliminar elemento
                  </Button>
                }
                title="¿Eliminar este elemento?"
                description="Esta acción no se puede deshacer."
                confirmLabel="Eliminar"
                variant="destructive"
                onConfirm={() => { }}
              />

              <ConfirmDialog
                trigger={
                  <Button>
                    <Check />
                    Aceptar condiciones
                  </Button>
                }
                title="¿Aceptar las condiciones?"
                description="Confirma que has leído y aceptas las condiciones indicadas."
                confirmLabel="Aceptar"
                onConfirm={() => { }}
              />
            </div>
          </div>

          <div className="space-y-4 border-t pt-6">
            <h3 className="text-lg font-semibold">
              DS-024 · Botón alto tipo mosaico responsive
            </h3>

            <p className="text-sm text-muted-foreground">
              Acciones destacadas organizadas en una cuadrícula
              adaptable al tamaño de pantalla.
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  titulo: "Crear Aura",
                  descripcion: "Registrar una nueva identidad",
                  Icono: Plus,
                },
                {
                  titulo: "Escanear QR",
                  descripcion: "Consultar un token",
                  Icono: QrCode,
                },
                {
                  titulo: "Mi Wallet",
                  descripcion: "Consultar mis Lumens",
                  Icono: Wallet,
                },
              ].map(({ titulo, descripcion, Icono }) => (
                <Button
                  key={titulo}
                  variant="outline"
                  className="h-auto min-h-32 w-full flex-col items-start justify-center gap-3 whitespace-normal p-6 text-left"
                >
                  <Icono size={28} className="shrink-0" />

                  <span className="flex flex-col items-start gap-1">
                    <span className="text-base font-semibold">
                      {titulo}
                    </span>
                    <span className="text-sm font-normal text-muted-foreground">
                      {descripcion}
                    </span>
                  </span>
                </Button>
              ))}
            </div>

            <p className="text-xs text-muted-foreground">
              En pantallas pequeñas se muestra una columna; en pantallas
              medianas, dos; y en pantallas grandes, tres.
            </p>
          </div>

          <div className="space-y-4 border-t pt-6">
            <h3 className="text-lg font-semibold">
              DS-025 · Botón cuadrado de acción
            </h3>

            <p className="text-sm text-muted-foreground">
              Botones cuadrados de mayor tamaño para acciones táctiles
              destacadas.
            </p>

            <div className="flex flex-wrap items-start gap-6">
              {[
                { nombre: "Crear", Icono: Plus, tamaño: 64 },
                { nombre: "Editar", Icono: Pencil, tamaño: 80 },
                { nombre: "Escanear", Icono: QrCode, tamaño: 96 },
              ].map(({ nombre, Icono, tamaño }) => (
                <div key={nombre} className="flex flex-col items-center gap-3">
                  <Button
                    variant="outline"
                    aria-label={nombre}
                    className="shrink-0 rounded-xl p-0"
                    style={{ width: tamaño, height: tamaño }}
                  >
                    <Icono size={28} strokeWidth={1.75} />
                  </Button>

                  <span className="text-sm font-medium">{nombre}</span>

                  <span className="text-xs text-muted-foreground">
                    {tamaño} × {tamaño} px
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 border-t pt-6">
            <h3 className="text-lg font-semibold">
              DS-026 · Botón flotante (FAB)
            </h3>

            <p className="text-sm text-muted-foreground">
              Acción principal flotante, ubicada en la esquina inferior
              derecha de una pantalla.
            </p>

            <FloatingActionShowcase />
          </div>

          <div className="space-y-4 border-t pt-6">
            <h3 className="text-lg font-semibold">
              DS-027 · Botón dividido con menú
            </h3>

            <p className="text-sm text-muted-foreground">
              Permite ejecutar una acción principal directamente
              o seleccionar una alternativa desde un menú desplegable.
            </p>

            <SplitButtonShowcase />
          </div>

          <div className="space-y-4 border-t pt-6">
            <h3 className="text-lg font-semibold">
              DS-028 · Grupo de botones
            </h3>

            <p className="text-sm text-muted-foreground">
              Permite seleccionar una opción entre varias acciones
              relacionadas, manteniendo visible la selección activa.
            </p>

            <ButtonGroupShowcase />
          </div>

          <div className="space-y-4 border-t pt-6">
            <h3 className="text-lg font-semibold">
              DS-029 · Copiar al portapapeles
            </h3>

            <p className="text-sm text-muted-foreground">
              Copia códigos, identificadores y enlaces con confirmación visual.
            </p>

            <CopyButtonShowcase />
          </div>

          <div className="space-y-4 border-t pt-6">
            <h3 className="text-lg font-semibold">
              DS-030 · Botón descargar
            </h3>

            <p className="text-sm text-muted-foreground">
              Descarga archivos con variantes de texto e icono.
            </p>

            <DownloadButtonShowcase />
          </div>

          <div className="space-y-4 border-t pt-6">
            <h3 className="text-lg font-semibold">
              DS-031 · Botón volver / cancelar
            </h3>

            <p className="text-sm text-muted-foreground">
              Volver permite regresar a una pantalla anterior.
              Cancelar descarta una operación en curso.
            </p>

            <BackCancelShowcase />
          </div>

          <div className="space-y-4 border-t pt-6">
            <h3 className="text-lg font-semibold">
              DS-033 · Botón de acción rápida
            </h3>

            <p className="text-sm text-muted-foreground">
              Acceso contextual a las acciones frecuentes de un elemento,
              sin ocupar espacio permanente con múltiples botones.
            </p>

            <QuickActionShowcase />
          </div>

        </section>
      </div>
    </main>
  );
}
