
"use client";

import Link from "next/link";
import { useState } from "react";
import { Mail, Search, UserRound } from "lucide-react";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxEmpty,
  ComboboxChips,
  ComboboxChip,
  ComboboxChipsInput,
} from "@/components/ui/combobox";

import BasicFieldsShowcase from "@/components/BasicFieldsShowcase";
import ChileanFieldsShowcase from "@/components/ChileanFieldsShowcase";
import SelectionControlsShowcase from "@/components/SelectionControlsShowcase";
import FieldMessagesShowcase from "@/components/FieldMessagesShowcase";

import { AuraDatePicker } from "@/components/AuraDatePicker";
import { AuraTimePicker } from "@/components/AuraTimePicker";
import { AuraDateRangePicker } from "@/components/AuraDateRangePicker";
import { AuraCalendar } from "@/components/AuraCalendar";
import { AuraColorPicker } from "@/components/AuraColorPicker";
import {
  AuraLocationPicker,
  type AuraLocationValue,
} from "@/components/AuraLocationPicker";
import { AuraAutocomplete } from "@/components/AuraAutocomplete";
import { AuraAffixInput } from "@/components/AuraAffixInput";
import { AuraIconInput } from "@/components/AuraIconInput";
import { AuraCharacterCounter } from "@/components/AuraCharacterCounter";
import { AuraValidatedField } from "@/components/AuraValidatedField";

import { validarCorreo } from "@/lib/validators";
import { locationDemoOptions } from "./location-demo-data";
import ReadOnlyFieldsShowcase from "@/components/ReadOnlyFieldsShowcase";
import MultiStepFormShowcase from "@/components/MultiStepFormShowcase";
import ConditionalFieldsShowcase from "@/components/ConditionalFieldsShowcase";

const comunasEjemplo = [
  "Santiago",
  "Providencia",
  "Las Condes",
  "Ñuñoa",
  "Maipú",
  "Talagante",
  "Peñaflor",
  "El Monte",
  "Isla de Maipo",
  "Padre Hurtado",
  "San Antonio",
];

const materialesEjemplo = [
  "PLA",
  "PETG",
  "ABS",
  "Aluminio",
  "Acero",
];

const especialidadesEjemplo = [
  { value: "traumatologia", label: "Traumatología" },
  { value: "cardiologia", label: "Cardiología" },
  { value: "neurologia", label: "Neurología" },
  { value: "pediatria", label: "Pediatría" },
  { value: "dermatologia", label: "Dermatología" },
];

const ocupacionesEjemplo = [
  { value: "medico", label: "Médico" },
  { value: "ingeniero", label: "Ingeniero" },
  { value: "profesor", label: "Profesor" },
  { value: "arquitecto", label: "Arquitecto" },
];



function DemoSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-5 border-t border-border pt-8">
      <div className="space-y-2">
        <h2 className="text-xl font-semibold">{title}</h2>
        {description && (
          <p className="text-sm text-muted-foreground">
            {description}
          </p>
        )}
      </div>
      {children}
    </section>
  );
}

export default function FormulariosPage() {
  const [colorSeleccionado, setColorSeleccionado] =
    useState("#0D9488");
  const [usuarioEjemplo, setUsuarioEjemplo] = useState("usuario123");
  const [correoEjemplo, setCorreoEjemplo] = useState("correo-invalido");
  const [usuarioEditado, setUsuarioEditado] = useState(false);
  const [correoEditado, setCorreoEditado] = useState(false);

  const [busquedaComuna, setBusquedaComuna] = useState("");

  const [materialesSeleccionados, setMaterialesSeleccionados] =
    useState<string[]>([]);

  const [diaCalendario, setDiaCalendario] =
    useState<Date | undefined>(undefined);

  const [correoDS059, setCorreoDS059] = useState("");

  const [ubicacion, setUbicacion] =
    useState<AuraLocationValue>({
      country: "CL",
      area_1: "CL-RM",
      area_2: "",
      area_3: "",
    });

  const comunasFiltradas = comunasEjemplo.filter((comuna) =>
    comuna
      .toLocaleLowerCase("es")
      .includes(busquedaComuna.toLocaleLowerCase("es"))
  );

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
            03. Formularios
          </h1>

          <p className="mt-3 text-muted-foreground">
            Campos, validaciones, selectores y fechas.
          </p>
        </header>

        <div className="space-y-10 py-10">
          <section className="space-y-5">
            <div className="space-y-2">
              <h2 className="text-xl font-semibold">
                DS-034 a DS-041 · Campos básicos
              </h2>

              <p className="text-sm text-muted-foreground">
                Entradas de texto, correo, contraseña,
                números, moneda CLP, URL y descripción.
              </p>
            </div>

            <BasicFieldsShowcase />
          </section>

          <DemoSection
            title="Campos específicos de Chile"
            description="Teléfono móvil chileno y RUT con formato y validación."
          >
            <ChileanFieldsShowcase />
          </DemoSection>

          <DemoSection
            title="DS-042 · Selector"
            description="Selección de una opción entre varias disponibles."
          >
            <div className="max-w-md space-y-2">
              <Label htmlFor="demo-tipo-aura">
                Tipo de Aura
              </Label>

              <Select>
                <SelectTrigger
                  id="demo-tipo-aura"
                  className="w-full"
                >
                  <SelectValue
                    placeholder="Selecciona un tipo"
                  >
                    {(value) => {
                      if (value === "person") return "Persona";
                      if (value === "pet") return "Mascota";
                      return "Selecciona un tipo";
                    }}
                  </SelectValue>
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="person">
                    Persona
                  </SelectItem>
                  <SelectItem value="pet">
                    Mascota
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </DemoSection>

          <DemoSection
            title="DS-043 · Selector con búsqueda"
            description="Permite buscar y seleccionar una opción de una lista extensa."
          >
            <div className="max-w-md space-y-2">
              <Label htmlFor="demo-comuna">
                Comuna
              </Label>

              <Combobox
                items={comunasFiltradas}
                inputValue={busquedaComuna}
                onInputValueChange={setBusquedaComuna}
              >
                <ComboboxInput
                  id="demo-comuna"
                  placeholder="Busca una comuna..."
                  className="w-full"
                  showClear
                />

                <ComboboxContent>
                  <ComboboxEmpty>
                    No se encontraron comunas.
                  </ComboboxEmpty>

                  <ComboboxList>
                    {comunasFiltradas.map((comuna) => (
                      <ComboboxItem
                        key={comuna}
                        value={comuna}
                      >
                        {comuna}
                      </ComboboxItem>
                    ))}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            </div>
          </DemoSection>

          <DemoSection
            title="DS-044 · Selección múltiple"
            description="Permite seleccionar varios elementos de una lista."
          >
            <div className="max-w-md space-y-2">
              <Label>Materiales disponibles</Label>

              <Combobox
                multiple
                items={materialesEjemplo}
                value={materialesSeleccionados}
                onValueChange={setMaterialesSeleccionados}
              >
                <ComboboxChips>
                  {materialesSeleccionados.map((material) => (
                    <ComboboxChip key={material}>
                      {material}
                    </ComboboxChip>
                  ))}

                  <ComboboxChipsInput
                    placeholder={
                      materialesSeleccionados.length === 0
                        ? "Selecciona materiales..."
                        : "Agregar otro..."
                    }
                  />
                </ComboboxChips>

                <ComboboxContent>
                  <ComboboxEmpty>
                    No se encontraron materiales.
                  </ComboboxEmpty>

                  <ComboboxList>
                    {materialesEjemplo.map((material) => (
                      <ComboboxItem
                        key={material}
                        value={material}
                      >
                        {material}
                      </ComboboxItem>
                    ))}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            </div>
          </DemoSection>

          <DemoSection
            title="DS-046 y DS-048 · Controles de selección"
          >
            <SelectionControlsShowcase />
          </DemoSection>

          <DemoSection
            title="DS-049 · Selector de fecha"
            description="Fecha editable con calendario, búsqueda de año y selección de mes."
          >
            <div className="max-w-sm space-y-2">
              <Label>Fecha de nacimiento</Label>

              <AuraDatePicker
                minYear={1900}
                maxYear={2030}
              />
            </div>
          </DemoSection>

          <DemoSection
            title="DS-050 · Selector de hora"
          >
            <AuraTimePicker />
          </DemoSection>

          <DemoSection
            title="DS-051 · Selector de rango de fechas"
          >
            <AuraDateRangePicker />
          </DemoSection>

          <DemoSection
            title="DS-052 · Calendario independiente"
            description="Calendario reutilizable para seleccionar días directamente dentro de una pantalla, sin abrir un desplegable."
          >
            <div className="w-fit max-w-full rounded-xl border border-border p-3">
              <AuraCalendar
                mode="single"
                selected={diaCalendario}
                onSelect={setDiaCalendario}
                minYear={1900}
                maxYear={2100}
              />
            </div>

            <p className="text-sm text-muted-foreground">
              Día seleccionado:{" "}
              <strong>
                {diaCalendario
                  ? diaCalendario.toLocaleDateString("es-CL")
                  : "Ninguno"}
              </strong>
            </p>
          </DemoSection>

          <DemoSection
            title="DS-053 · Selector de color"
            description="Paleta de 12 colores predefinidos. Selección única, sin ingreso manual de códigos HEX."
          >
            <AuraColorPicker
              value={colorSeleccionado}
              onChange={setColorSeleccionado}
            />
          </DemoSection>

          <DemoSection
            title="DS-054 · Selector geográfico jerárquico"
            description="Cuatro niveles dependientes. País y región preseleccionados como demostración."
          >
            <AuraLocationPicker
              value={ubicacion}
              onChange={setUbicacion}
              options={locationDemoOptions}
              labels={{
                country: "País",
                area_1: "Región",
                area_2: "Provincia",
                area_3: "Comuna",
              }}
            />
          </DemoSection>

          <DemoSection
            title="DS-055 · Autocompletado"
            description="Permite seleccionar desde una lista o introducir un valor personalizado."
          >
            <div className="space-y-5">
              <div className="space-y-2">
                <Label>
                  Selección obligatoria desde una lista
                </Label>

                <AuraAutocomplete
                  placeholder="Buscar especialidad..."
                  options={especialidadesEjemplo}
                />
              </div>

              <div className="space-y-2">
                <Label>
                  Autocompletado con texto libre
                </Label>

                <AuraAutocomplete
                  allowCustomValue
                  placeholder="Escribir ocupación..."
                  options={ocupacionesEjemplo}
                />
              </div>
            </div>
          </DemoSection>

          <DemoSection
            title="DS-056 · Campo con prefijo y sufijo"
          >

            <div className="grid gap-5 sm:grid-cols-2">
              <AuraAffixInput
                label="Monto"
                mode="integer"
                prefix="$"
                suffix="CLP"
                placeholder="25000"
                min={0}
                helperText="Solo números enteros."
              />

              <AuraAffixInput
                label="Peso"
                mode="decimal"
                suffix="kg"
                placeholder="72,5"
                min={0}
                helperText="Admite números decimales."
              />

              <AuraAffixInput
                label="Sitio web"
                type="url"
                prefix="https://"
                placeholder="myaura.cl"
                helperText="Introduce un dominio válido."
              />

              <AuraAffixInput
                label="Descuento"
                mode="percentage"
                suffix="%"
                placeholder="15"
                min={0}
                max={100}
                helperText="Valor entre 0 y 100."
              />

              <AuraAffixInput
                label="Distancia"
                mode="decimal"
                suffix="km"
                placeholder="10,5"
                min={0}
                helperText="Introduce una distancia positiva."
              />

              <AuraAffixInput
                label="Porcentaje requerido"
                mode="percentage"
                suffix="%"
                placeholder="0"
                min={0.01}
                max={100}
                required
                helperText="Obligatorio. Mayor que 0 y hasta 100."
              />
            </div>

          </DemoSection>

          <DemoSection
            title="DS-057 · Campo con icono"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <AuraIconInput
                label="Correo electrónico"
                type="email"
                icon={<Mail className="size-4" />}
                placeholder="correo@ejemplo.cl"
              />

              <AuraIconInput
                label="Buscar"
                type="search"
                icon={<Search className="size-4" />}
                placeholder="Buscar usuario..."
              />

              <AuraIconInput
                label="Nombre de usuario"
                icon={<UserRound className="size-4" />}
                iconPosition="end"
                placeholder="Nombre"
              />

              <AuraIconInput
                label="Contraseña"
                type="password"
                placeholder="Introduce tu contraseña"
              />

              <AuraIconInput
                label="Usuario válido"
                icon={<UserRound className="size-4" />}
                value={usuarioEjemplo}
                status={usuarioEditado ? "default" : "success"}
                onFocus={() => {
                  if (!usuarioEditado) {
                    setUsuarioEjemplo("");
                    setUsuarioEditado(true);
                  }
                }}
                onChange={(event) => setUsuarioEjemplo(event.target.value)}
                placeholder="Escribe un usuario..."
              />

              <AuraIconInput
                label="Correo inválido"
                type="email"
                icon={<Mail className="size-4" />}
                value={correoEjemplo}
                status={correoEditado ? "default" : "error"}
                error={
                  correoEditado
                    ? undefined
                    : "Introduce un correo válido."
                }
                onFocus={() => {
                  if (!correoEditado) {
                    setCorreoEjemplo("");
                    setCorreoEditado(true);
                  }
                }}
                onChange={(event) => setCorreoEjemplo(event.target.value)}
                placeholder="Escribe un correo..."
              />
            </div>
          </DemoSection>

          <DemoSection
            title="DS-058 · Contador de caracteres"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <AuraCharacterCounter
                label="Nombre corto"
                maxLength={30}
                placeholder="Escribe un nombre..."
                helperText="Máximo 30 caracteres."
              />

              <AuraCharacterCounter
                label="Descripción de Aura"
                multiline
                rows={4}
                maxLength={100}
                placeholder="Escribe una descripción..."
                helperText="El límite se aplica automáticamente."
              />

              <AuraCharacterCounter
                label="Observaciones"
                multiline
                rows={4}
                maxLength={80}
                enforceLimit={false}
                placeholder="Escribe libremente..."
                helperText="Modo informativo: permite superar el límite."
              />

              <AuraCharacterCounter
                label="Campo cercano al límite"
                maxLength={20}
                defaultValue="Ejemplo de texto"
                helperText="Prueba el cambio de color."
              />
            </div>
          </DemoSection>

          <DemoSection
            title="DS-059 · Validación en tiempo real"
            description="El campo se valida al abandonarlo por primera vez. Después, la validación se actualiza mientras escribes."
          >
            <div className="max-w-md">
              <AuraValidatedField
                id="ds059-correo"
                label="Correo electrónico"
                type="email"
                placeholder="nombre@ejemplo.cl"
                required
                value={correoDS059}
                onChange={setCorreoDS059}
                validate={validarCorreo}
              />
            </div>
          </DemoSection>
          <DemoSection
            title="DS-061 · Campo de solo lectura"
            description="Datos visibles y seleccionables, pero no editables. El botón de copia es opcional."
          >
            <ReadOnlyFieldsShowcase />
          </DemoSection>
          <DemoSection
            title="DS-062 · Formulario de múltiples pasos"
            description="Navegación entre etapas con validación y conservación de datos."
          >
            <MultiStepFormShowcase />
          </DemoSection>
          <section className="border-t border-border pt-8">
            <FieldMessagesShowcase />
          </section>
          <DemoSection
            title="DS-064 · Campos condicionales"
            description="Campos visibles y obligatorios según condiciones encadenadas."
          >
            <ConditionalFieldsShowcase />
          </DemoSection>
        </div>
      </div>
    </main>
  );
}