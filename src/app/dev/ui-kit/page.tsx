
import Link from "next/link";

const secciones = [
  {
    titulo: "01. Identidad y fundamentos",
    descripcion: "Logos, colores, tipografía y fundamentos visuales.",
    ruta: "/dev/ui-kit/identidad",
  },
  {
    titulo: "02. Botones y acciones",
    descripcion: "Botones, tamaños, iconos y confirmaciones.",
    ruta: "/dev/ui-kit/botones",
  },
  {
    titulo: "03. Formularios",
    descripcion: "Campos, validaciones, selectores y fechas.",
    ruta: "/dev/ui-kit/formularios",
  },
];

export default function UIKitPage() {
  return (
    <main className="min-h-screen bg-background px-6 py-12 text-foreground">
      <div className="mx-auto max-w-6xl">
        <header className="border-b border-border pb-8">
          <p className="text-sm font-semibold text-primary">
            AURA DESIGN SYSTEM
          </p>
          <h1 className="mt-3 text-3xl font-bold">UI Kit</h1>
          <p className="mt-3 text-muted-foreground">
            Catálogo visual de componentes de myAura.
          </p>
        </header>

        <div className="grid gap-5 py-10 md:grid-cols-2">
          {secciones.map((seccion) => (
            <Link
              key={seccion.ruta}
              href={seccion.ruta}
              className="rounded-xl border border-border p-6 transition-colors hover:bg-muted"
            >
              <h2 className="text-lg font-semibold">
                {seccion.titulo}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {seccion.descripcion}
              </p>
              <p className="mt-5 text-sm font-semibold text-primary">
                Abrir sección →
              </p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
