
import Link from "next/link";
import AuraLogo from "@/components/AuraLogo";
import AuraSplash from "@/components/AuraSplash";
import {
  UserRound,
  PawPrint,
  QrCode,
  ScanLine,
  Wallet,
  Package,
  Truck,
  Settings,
  ShieldCheck,
  Bell,
  CircleHelp,
  Search,
  Plus,
  Pencil,
  Trash2,
  Check,
  X,
  AlertTriangle,
  Info,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import ThemeSelector from "@/components/ThemeSelector";
import AnimationShowcase from "@/components/AnimationShowcase";

export default function IdentidadPage() {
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
            01. Identidad y fundamentos
          </h1>
          <p className="mt-3 text-muted-foreground">
            Logos, colores, tipografía y fundamentos visuales.
          </p>
        </header>

        <section className="py-10">
          <h2 className="text-xl font-semibold">
            DS-001 · Logo myAura
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Variantes oficiales del logo e isotipo.
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div className="flex min-h-64 flex-col items-center justify-center gap-6 rounded-xl border border-border p-6">
              <AuraLogo variant="vertical" size={120} />
              <p className="text-sm text-muted-foreground">
                Logo vertical
              </p>
            </div>

            <div className="flex min-h-64 flex-col items-center justify-center gap-6 rounded-xl border border-border p-6">
              <AuraLogo variant="horizontal" size={90} />
              <p className="text-sm text-muted-foreground">
                Logo horizontal
              </p>
            </div>

            <div className="flex min-h-64 flex-col items-center justify-center gap-6 rounded-xl border border-border p-6">
              <AuraLogo variant="icon" size={100} />
              <p className="text-sm text-muted-foreground">
                Isotipo
              </p>
            </div>
          </div>

          <div className="mt-12 border-t border-border pt-8">
            <h2 className="text-xl font-semibold">
              DS-002 · Splash y animación de marca
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Animación secuencial oficial de myAura.
            </p>

            <div className="mt-6 flex justify-center">
              <div className="flex w-full max-w-md flex-col items-center rounded-xl border border-border p-8">
                <AuraSplash />
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-border pt-8">
            <h2 className="text-xl font-semibold">
              DS-003 · Paleta semántica de colores
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Colores oficiales de myAura, vinculados a las variables
              del Design System.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Principal", "--aura-primary"],
                ["Principal hover", "--aura-primary-hover"],
                ["Principal suave", "--aura-primary-soft"],
                ["Texto", "--aura-text"],
                ["Texto secundario", "--aura-text-secondary"],
                ["Texto inverso", "--aura-text-inverse"],
                ["Fondo", "--aura-background"],
                ["Superficie", "--aura-surface"],
                ["Superficie elevada", "--aura-surface-raised"],
                ["Bordes", "--aura-border"],
                ["Éxito", "--aura-success"],
                ["Advertencia", "--aura-warning"],
                ["Peligro", "--aura-danger"],
                ["Información", "--aura-info"],
              ].map(([nombre, variable]) => (
                <div
                  key={variable}
                  className="overflow-hidden rounded-xl border border-border"
                >
                  <div
                    className="h-24 border-b border-border"
                    style={{ backgroundColor: `var(${variable})` }}
                  />

                  <div className="space-y-1 p-4">
                    <p className="text-sm font-semibold">{nombre}</p>
                    <p className="break-all font-mono text-xs text-muted-foreground">
                      {variable}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 border-t border-border pt-8">
            <h2 className="text-xl font-semibold">
              DS-004 · Tipografías y jerarquías
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Familias tipográficas y escala de tamaños oficiales de myAura.
            </p>

            <div className="mt-6 space-y-8">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-xl border border-border p-5">
                  <p className="text-sm text-muted-foreground">
                    Geist Sans · Texto general
                  </p>
                  <p
                    className="mt-4 text-2xl"
                    style={{ fontFamily: "var(--aura-font-body)" }}
                  >
                    Identidad que conecta
                  </p>
                </div>

                <div className="rounded-xl border border-border p-5">
                  <p className="text-sm text-muted-foreground">
                    Nunito · Marca
                  </p>
                  <p
                    className="mt-4 text-2xl font-bold"
                    style={{ fontFamily: "var(--aura-font-brand)" }}
                  >
                    myAura
                  </p>
                </div>

                <div className="rounded-xl border border-border p-5">
                  <p className="text-sm text-muted-foreground">
                    Geist Mono · Datos y códigos
                  </p>
                  <p
                    className="mt-4 text-lg"
                    style={{ fontFamily: "var(--aura-font-mono)" }}
                  >
                    ML-12-345-678
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-border p-6">
                <h3 className="text-lg font-semibold">
                  Escala tipográfica
                </h3>

                <div className="mt-6 space-y-6">
                  {[
                    ["XS", "--aura-text-xs"],
                    ["SM", "--aura-text-sm"],
                    ["Base", "--aura-text-base"],
                    ["LG", "--aura-text-lg"],
                    ["XL", "--aura-text-xl"],
                    ["2XL", "--aura-text-2xl"],
                    ["3XL", "--aura-text-3xl"],
                  ].map(([nombre, variable]) => (
                    <div
                      key={variable}
                      className="border-b border-border pb-4 last:border-0"
                    >
                      <p className="mb-2 font-mono text-xs text-muted-foreground">
                        {nombre} · {variable}
                      </p>

                      <p
                        style={{
                          fontSize: `var(${variable})`,
                          lineHeight: 1.3,
                        }}
                      >
                        Identidad que conecta
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-border pt-8">
            <h2 className="text-xl font-semibold">
              DS-005 · Escala de espaciados
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Sistema de espaciados basado en una unidad de 4 px.
            </p>

            <div className="mt-6 space-y-5 rounded-xl border border-border p-6">
              {[
                ["XS", "--aura-space-xs", "4 px"],
                ["SM", "--aura-space-sm", "8 px"],
                ["MD", "--aura-space-md", "12 px"],
                ["LG", "--aura-space-lg", "16 px"],
                ["XL", "--aura-space-xl", "24 px"],
                ["2XL", "--aura-space-2xl", "32 px"],
                ["3XL", "--aura-space-3xl", "48 px"],
              ].map(([nombre, variable, medida]) => (
                <div
                  key={variable}
                  className="grid grid-cols-[65px_1fr] items-center gap-4 sm:grid-cols-[65px_110px_1fr]"
                >
                  <span className="text-sm font-semibold">
                    {nombre}
                  </span>

                  <span className="hidden font-mono text-xs text-muted-foreground sm:block">
                    {medida}
                  </span>

                  <div className="flex items-center gap-3">
                    <div
                      className="h-6 shrink-0 rounded-sm bg-primary"
                      style={{ width: `var(${variable})` }}
                    />

                    <span className="break-all font-mono text-xs text-muted-foreground">
                      {variable}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 border-t border-border pt-8">
            <h2 className="text-xl font-semibold">
              DS-006 · Radios, bordes y sombras
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Formas y niveles de elevación utilizados en los componentes de myAura.
            </p>

            <div className="mt-6 space-y-8">
              <div>
                <h3 className="mb-4 text-lg font-semibold">
                  Radios de esquina
                </h3>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    ["SM", "--aura-radius-sm", "6 px"],
                    ["MD", "--aura-radius-md", "10 px"],
                    ["LG", "--aura-radius-lg", "16 px"],
                    ["XL", "--aura-radius-xl", "24 px"],
                  ].map(([nombre, variable, medida]) => (
                    <div
                      key={variable}
                      className="space-y-3 rounded-xl border border-border p-4"
                    >
                      <div
                        className="h-24 border-2 border-primary bg-primary-soft"
                        style={{ borderRadius: `var(${variable})` }}
                      />
                      <p className="text-sm font-semibold">
                        {nombre} · {medida}
                      </p>
                      <p className="break-all font-mono text-xs text-muted-foreground">
                        {variable}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-border pt-6">
                <h3 className="mb-4 text-lg font-semibold">
                  Bordes
                </h3>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-lg border border-border p-6">
                    <p className="text-sm font-semibold">
                      Borde estándar
                    </p>
                    <p className="mt-2 text-xs text-muted-foreground">
                      1 px
                    </p>
                  </div>

                  <div className="rounded-lg border-2 border-border p-6">
                    <p className="text-sm font-semibold">
                      Borde destacado
                    </p>
                    <p className="mt-2 text-xs text-muted-foreground">
                      2 px
                    </p>
                  </div>

                  <div className="rounded-lg border-2 border-primary p-6">
                    <p className="text-sm font-semibold">
                      Borde de marca
                    </p>
                    <p className="mt-2 text-xs text-muted-foreground">
                      2 px · Principal
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-border pt-6">
                <h3 className="mb-4 text-lg font-semibold">
                  Sombras
                </h3>

                <div className="grid gap-6 sm:grid-cols-3">
                  {[
                    ["Suave", "shadow-sm"],
                    ["Media", "shadow-md"],
                    ["Elevada", "shadow-xl"],
                  ].map(([nombre, sombra]) => (
                    <div
                      key={nombre}
                      className={`rounded-xl border border-border bg-card p-8 ${sombra}`}
                    >
                      <p className="text-sm font-semibold">
                        {nombre}
                      </p>
                      <p className="mt-2 font-mono text-xs text-muted-foreground">
                        {sombra}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-border pt-8">
            <h2 className="text-xl font-semibold">
              DS-007 · Iconografía Lucide
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Catálogo de iconos para navegación, entidades, acciones y estados de myAura.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {[
                { nombre: "Persona", Icono: UserRound },
                { nombre: "Mascota", Icono: PawPrint },
                { nombre: "Código QR", Icono: QrCode },
                { nombre: "Escanear", Icono: ScanLine },
                { nombre: "Wallet", Icono: Wallet },
                { nombre: "Producción", Icono: Package },
                { nombre: "Despacho", Icono: Truck },
                { nombre: "Configuración", Icono: Settings },
                { nombre: "Seguridad", Icono: ShieldCheck },
                { nombre: "Notificaciones", Icono: Bell },
                { nombre: "Ayuda", Icono: CircleHelp },
                { nombre: "Buscar", Icono: Search },
                { nombre: "Agregar", Icono: Plus },
                { nombre: "Editar", Icono: Pencil },
                { nombre: "Eliminar", Icono: Trash2 },
                { nombre: "Confirmar", Icono: Check },
                { nombre: "Cerrar", Icono: X },
                { nombre: "Advertencia", Icono: AlertTriangle },
                { nombre: "Información", Icono: Info },
                { nombre: "Anterior", Icono: ArrowLeft },
                { nombre: "Siguiente", Icono: ArrowRight },
              ].map(({ nombre, Icono }) => (
                <div
                  key={nombre}
                  className="flex flex-col items-center justify-center gap-3 rounded-xl border border-border p-5"
                >
                  <Icono size={24} strokeWidth={1.75} aria-hidden="true" />
                  <span className="text-center text-xs text-muted-foreground">
                    {nombre}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-xl border border-border p-6">
              <h3 className="text-lg font-semibold">
                Tamaños de iconos
              </h3>

              <div className="mt-6 flex flex-wrap items-end gap-10">
                {[
                  { tamaño: 16, uso: "Compacto" },
                  { tamaño: 20, uso: "Controles" },
                  { tamaño: 24, uso: "Estándar" },
                  { tamaño: 32, uso: "Destacado" },
                  { tamaño: 48, uso: "Ilustrativo" },
                ].map(({ tamaño, uso }) => (
                  <div
                    key={tamaño}
                    className="flex flex-col items-center gap-3"
                  >
                    <ShieldCheck size={tamaño} strokeWidth={1.75} />
                    <span className="text-xs text-muted-foreground">
                      {tamaño} px
                    </span>
                    <span className="text-xs font-medium">{uso}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-border p-6">
              <h3 className="text-lg font-semibold">
                Grosor del trazo
              </h3>

              <div className="mt-6 flex flex-wrap gap-10">
                {[1.5, 1.75, 2, 2.5].map((grosor) => (
                  <div
                    key={grosor}
                    className="flex flex-col items-center gap-3"
                  >
                    <Settings size={32} strokeWidth={grosor} />
                    <span className="text-xs text-muted-foreground">
                      {grosor} px
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-border pt-8">
            <h2 className="text-xl font-semibold">
              DS-008 · Modo claro y oscuro
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Selecciona la apariencia de myAura. El modo automático
              sigue la configuración del dispositivo.
            </p>

            <div className="mt-6">
              <ThemeSelector />
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-card p-6 text-card-foreground">
                <h3 className="font-semibold">Superficie elevada</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Ejemplo de texto secundario y bordes adaptados al tema.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-muted p-6">
                <h3 className="font-semibold">Superficie secundaria</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Los colores provienen de las variables semánticas.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-border pt-8">
            <h2 className="text-xl font-semibold">
              DS-009 · Tamaños y anchos máximos
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Dimensiones estandarizadas para controles y contenedores de myAura.
            </p>

            <div className="mt-8 space-y-10">
              <div>
                <h3 className="text-lg font-semibold">
                  Alturas de controles
                </h3>

                <div className="mt-5 flex flex-wrap items-end gap-6">
                  {[
                    ["SM", "--aura-control-sm", "32 px"],
                    ["MD", "--aura-control-md", "40 px"],
                    ["LG", "--aura-control-lg", "48 px"],
                  ].map(([nombre, variable, medida]) => (
                    <div key={variable} className="space-y-3">
                      <div
                        className="flex w-36 items-center justify-center rounded-lg border border-primary bg-primary-soft text-sm font-semibold"
                        style={{ height: `var(${variable})` }}
                      >
                        {nombre}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {medida}
                      </p>
                      <p className="font-mono text-xs text-muted-foreground">
                        {variable}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-border pt-8">
                <h3 className="text-lg font-semibold">
                  Anchos máximos de contenido
                </h3>

                <p className="mt-2 text-sm text-muted-foreground">
                  Los contenedores se adaptan al espacio disponible,
                  sin superar su ancho máximo.
                </p>

                <div className="mt-6 space-y-6">
                  {[
                    ["SM", "--aura-content-sm", "640 px"],
                    ["MD", "--aura-content-md", "960 px"],
                    ["LG", "--aura-content-lg", "1200 px"],
                  ].map(([nombre, variable, medida]) => (
                    <div key={variable}>
                      <div className="mb-2 flex flex-wrap items-center gap-3">
                        <span className="text-sm font-semibold">
                          {nombre} · {medida}
                        </span>
                        <span className="font-mono text-xs text-muted-foreground">
                          {variable}
                        </span>
                      </div>

                      <div
                        className="flex min-h-16 w-full items-center justify-center rounded-lg border border-primary bg-primary-soft p-4 text-center text-sm font-medium"
                        style={{ maxWidth: `var(${variable})` }}
                      >
                        Área de contenido {nombre}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-border pt-8">
            <h2 className="text-xl font-semibold">
              DS-010 · Estados interactivos
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Comportamiento visual de los controles al interactuar
              con ellos.
            </p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="rounded-xl border border-border p-6">
                <h3 className="font-semibold">Hover</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Pasa el cursor sobre el botón.
                </p>
                <button
                  type="button"
                  className="mt-5 rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground transition-colors hover:opacity-80"
                >
                  Probar hover
                </button>
              </div>

              <div className="rounded-xl border border-border p-6">
                <h3 className="font-semibold">Focus</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Haz clic o navega con Tab hasta el campo.
                </p>
                <input
                  type="text"
                  placeholder="Probar focus"
                  className="mt-5 h-10 w-full rounded-lg border border-input bg-background px-3 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                />
              </div>

              <div className="rounded-xl border border-border p-6">
                <h3 className="font-semibold">Active</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Mantén presionado el botón para observar el efecto.
                </p>
                <button
                  type="button"
                  className="mt-5 rounded-lg border border-border bg-card px-5 py-3 font-semibold text-card-foreground transition-transform active:scale-95"
                >
                  Probar active
                </button>
              </div>

              <div className="rounded-xl border border-border p-6">
                <h3 className="font-semibold">Disabled</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  El control deshabilitado no permite interacción.
                </p>
                <button
                  type="button"
                  disabled
                  className="mt-5 cursor-not-allowed rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground opacity-50"
                >
                  Acción deshabilitada
                </button>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-border pt-8">
            <h2 className="text-xl font-semibold">
              DS-011 · Animaciones y transiciones
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Laboratorio de movimientos y transiciones de myAura.
              Los valores son provisionales.
            </p>

            <div className="mt-6">
              <AnimationShowcase />
            </div>
          </div>

          <div className="mt-12 border-t border-border pt-8">
            <h2 className="text-xl font-semibold">
              DS-012 · Accesibilidad y contraste
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Pruebas visuales de legibilidad, navegación y accesibilidad
              en los temas claro y oscuro.
            </p>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-border bg-background p-6">
                <h3 className="font-semibold">Jerarquía de textos</h3>

                <p className="mt-5 text-lg font-semibold text-foreground">
                  Texto principal
                </p>

                <p className="mt-3 text-sm text-muted-foreground">
                  Texto secundario para descripciones e información
                  complementaria.
                </p>

                <p className="mt-3 text-xs text-muted-foreground">
                  Texto pequeño: comprobar su legibilidad.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-6">
                <h3 className="font-semibold">Colores semánticos</h3>

                <div className="mt-5 space-y-3">
                  {[
                    ["Éxito", "--aura-success"],
                    ["Advertencia", "--aura-warning"],
                    ["Peligro", "--aura-danger"],
                    ["Información", "--aura-info"],
                  ].map(([nombre, variable]) => (
                    <div key={variable} className="flex items-center gap-3">
                      <span
                        className="h-4 w-4 shrink-0 rounded-full"
                        style={{ backgroundColor: `var(${variable})` }}
                        aria-hidden="true"
                      />
                      <span className="text-sm text-foreground">
                        {nombre}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="mt-5 text-xs text-muted-foreground">
                  Los estados se identifican mediante texto además del color.
                </p>
              </div>

              <div className="rounded-xl border border-border p-6">
                <h3 className="font-semibold">Navegación con teclado</h3>

                <p className="mt-2 text-sm text-muted-foreground">
                  Utiliza Tab para recorrer los controles y observa
                  el indicador de foco.
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  {["Primero", "Segundo", "Tercero"].map((nombre) => (
                    <button
                      key={nombre}
                      type="button"
                      className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-card-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                      {nombre}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-border p-6">
                <h3 className="font-semibold">Movimiento reducido</h3>

                <p className="mt-2 text-sm text-muted-foreground">
                  Si el dispositivo solicita reducir el movimiento,
                  esta animación se desactiva.
                </p>

                <div className="mt-5 flex min-h-16 items-center">
                  <div className="h-12 w-12 rounded-lg bg-primary transition-transform duration-500 hover:translate-x-6 motion-reduce:transform-none motion-reduce:transition-none" />
                </div>

                <p className="mt-3 text-xs text-muted-foreground">
                  Pasa el cursor sobre el cuadrado para probarlo.
                </p>
              </div>
            </div>
          </div>

        </section>
      </div>
    </main>
  );
}
