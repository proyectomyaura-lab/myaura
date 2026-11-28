# myAura — Design System reorganizado por componentes

**Versión propuesta 0.0.3 · Revisión estructural del inventario DS-001 a DS-378**

## Principio rector

Un componente existe por su **estructura o comportamiento reutilizable**, no por el contenido que muestra ni por la pantalla en que aparece. Un identificador DS antiguo es un requisito/caso de uso, **no una obligación de crear un archivo `.tsx`**.

El catálogo distingue: **COMPONENTE** (pieza reutilizable), **VARIANTE** (propiedad/estado), **COMPOSICIÓN** (varios componentes), **FLUJO** (lógica de negocio), **REGLA** (criterio transversal).

**Método de trabajo:** componente en `src/components/`; demostraciones directamente en `src/app/dev/ui-kit/.../page.tsx`; lógica común en `src/lib/` solo cuando se justifique. Reutilizar primero lo existente. Implementar just-in-time.

**Importante:** los nombres de familias de este documento son propuestas conceptuales, no afirmaciones de que esos archivos ya existen. La reorganización no exige renombrar ni refactorizar código actual. Los estados históricos del archivo original no constituyen verificación de implementación. DS-063 queda no aplicable por ahora; DS-064 está definido pero no aprobado.

## A. Catálogo de familias reutilizables

**44 familias conceptuales**. Algunas agrupan varios componentes independientes existentes (por ejemplo, DatePicker y Calendar); no implican exactamente un archivo por fila.

### C-01 · Fundamentos y reglas (no componentes)

**Propósito:** Tokens, identidad y accesibilidad.  **DS originales:** 1-12,363-378.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-001 | Logo horizontal, vertical e isotipo | Regla/fundamento |
| DS-002 | Splash y animación de marca | Regla/fundamento |
| DS-003 | Paleta semántica de colores | Regla/fundamento |
| DS-004 | Tipografías y jerarquías | Regla/fundamento |
| DS-005 | Escala de espaciados | Regla/fundamento |
| DS-006 | Radios, bordes y sombras | Regla/fundamento |
| DS-007 | Iconografía Lucide | Regla/fundamento |
| DS-008 | Modo claro y oscuro | Regla/fundamento |
| DS-009 | Tokens de tamaños y anchos máximos | Regla/fundamento |
| DS-010 | Estados hover, focus, active y disabled | Regla/fundamento |
| DS-011 | Animaciones y transiciones | Regla/fundamento |
| DS-012 | Reglas de accesibilidad y contraste | Regla/fundamento |
| DS-363 | Variantes móvil/tablet/escritorio | Regla/fundamento |
| DS-364 | Botones táctiles de tamaño adecuado | Regla/fundamento |
| DS-365 | Navegación completa por teclado | Regla/fundamento |
| DS-366 | Indicadores visibles de foco | Regla/fundamento |
| DS-367 | Mensajes accesibles para lectores de pantalla | Regla/fundamento |
| DS-368 | Contraste de texto y controles | Regla/fundamento |
| DS-369 | Respeto a movimiento reducido | Regla/fundamento |
| DS-370 | Tablas adaptadas a móvil | Regla/fundamento |
| DS-371 | Modales adaptados a móvil | Regla/fundamento |
| DS-372 | Menús accesibles | Regla/fundamento |
| DS-373 | Escala de texto adaptable | Regla/fundamento |
| DS-374 | Estados de error accesibles | Regla/fundamento |
| DS-375 | Pruebas de zoom y orientación | Regla/fundamento |
| DS-376 | Diseño para textos largos | Regla/fundamento |
| DS-377 | Áreas seguras en teléfonos | Regla/fundamento |
| DS-378 | Prevención de desbordamientos horizontales | Regla/fundamento |

### C-02 · AuraButton

**Propósito:** Botón y variantes, acciones icono, carga, confirmación.  **DS originales:** 13-33.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-013 | Botón principal | Variante/caso de uso |
| DS-014 | Botón secundario | Variante/caso de uso |
| DS-015 | Botón de contorno | Variante/caso de uso |
| DS-016 | Botón discreto (ghost) | Variante/caso de uso |
| DS-017 | Botón destructivo | Variante/caso de uso |
| DS-018 | Botón deshabilitado | Variante/caso de uso |
| DS-019 | Botón pequeño, mediano y grande | Variante/caso de uso |
| DS-020 | Botón con icono | Variante/caso de uso |
| DS-021 | Botón solo icono | Variante/caso de uso |
| DS-022 | Botón con indicador de carga | Variante/caso de uso |
| DS-023 | Botón de ancho completo | Variante/caso de uso |
| DS-024 | Botón alto tipo mosaico responsive | Variante/caso de uso |
| DS-025 | Botón cuadrado de acción | Variante/caso de uso |
| DS-026 | Botón flotante (FAB) | Variante/caso de uso |
| DS-027 | Botón dividido con menú | Variante/caso de uso |
| DS-028 | Grupo de botones | Variante/caso de uso |
| DS-029 | Botón copiar al portapapeles | Variante/caso de uso |
| DS-030 | Botón descargar | Variante/caso de uso |
| DS-031 | Botón volver / cancelar | Variante/caso de uso |
| DS-032 | Botón confirmar con doble validación | Variante/caso de uso |
| DS-033 | Botón de acción rápida | Variante/caso de uso |

### C-03 · AuraInput / AuraAffixInput / AuraIconInput

**Propósito:** Entrada textual, formatos, iconos y prefijos.  **DS originales:** 34-41,56-57,61.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-034 | Campo de texto | Variante/caso de uso |
| DS-035 | Campo de correo electrónico | Variante/caso de uso |
| DS-036 | Campo de contraseña con mostrar/ocultar | Variante/caso de uso |
| DS-037 | Campo numérico | Variante/caso de uso |
| DS-038 | Campo monetario CLP / otras monedas | Variante/caso de uso |
| DS-039 | Campo telefónico internacional | Variante/caso de uso |
| DS-040 | Campo URL | Variante/caso de uso |
| DS-041 | Campo multilínea (textarea) | Variante/caso de uso |
| DS-056 | Campo con prefijo y sufijo | Variante/caso de uso |
| DS-057 | Campo con icono | Variante/caso de uso |
| DS-061 | Campo de solo lectura | Variante/caso de uso |

### C-04 · AuraSelect / AuraCombobox / AuraMultiSelect

**Propósito:** Selección y autocompletado.  **DS originales:** 42-44,55.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-042 | Selector desplegable | Variante/caso de uso |
| DS-043 | Selector con búsqueda | Variante/caso de uso |
| DS-044 | Selector múltiple | Variante/caso de uso |
| DS-055 | Autocompletado | Variante/caso de uso |

### C-05 · AuraCheckbox / AuraRadio / AuraSwitch / AuraSegmented

**Propósito:** Controles de selección.  **DS originales:** 45-48.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-045 | Casilla checkbox | Variante/caso de uso |
| DS-046 | Botones radio | Variante/caso de uso |
| DS-047 | Interruptor switch | Variante/caso de uso |
| DS-048 | Selector segmentado | Variante/caso de uso |

### C-06 · AuraDatePicker / AuraTimePicker / AuraDateRangePicker / AuraCalendar

**Propósito:** Fechas y horas.  **DS originales:** 49-52.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-049 | Selector de fecha | Variante/caso de uso |
| DS-050 | Selector de hora | Variante/caso de uso |
| DS-051 | Selector de rango de fechas | Variante/caso de uso |
| DS-052 | Calendario | Variante/caso de uso |

### C-07 · AuraColorPicker / AuraLocationPicker

**Propósito:** Color y ubicación.  **DS originales:** 53-54.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-053 | Selector de color | Variante/caso de uso |
| DS-054 | Selector de país, región y comuna | Variante/caso de uso |

### C-08 · AuraCharacterCounter / AuraValidatedField / AuraFieldMessage

**Propósito:** Comportamientos de campo y feedback.  **DS originales:** 58-60.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-058 | Contador de caracteres | Variante/caso de uso |
| DS-059 | Validación en tiempo real | Variante/caso de uso |
| DS-060 | Mensajes de error y ayuda | Variante/caso de uso |

### C-09 · AuraMultiStepForm / reglas condicionales / editor enriquecido

**Propósito:** Composición de formularios y motor de reglas.  **DS originales:** 62-65,158-159.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-062 | Formulario de varios pasos | Variante/caso de uso |
| DS-063 | Formulario con guardado de borrador | No aplicable actualmente |
| DS-064 | Formulario con campos condicionales | Reglas condicionales, no campos nuevos |
| DS-065 | Editor de texto enriquecido | Componente opcional según necesidad |
| DS-158 | Asistente paso a paso (wizard) | Variante/caso de uso |
| DS-159 | Indicador de pasos | Variante/caso de uso |

### C-10 · AuraHeader / AuraFooter

**Propósito:** Estructura pública y autenticada.  **DS originales:** 66-67,78-79.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-066 | Header público | Variante/caso de uso |
| DS-067 | Header autenticado | Variante/caso de uso |
| DS-078 | Pie de página público | Variante/caso de uso |
| DS-079 | Pie de página interno | Variante/caso de uso |

### C-11 · AuraSidebar / AuraMobileNavigation

**Propósito:** Navegación lateral y móvil.  **DS originales:** 68-71.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-068 | Barra lateral (sidebar) | Variante/caso de uso |
| DS-069 | Menú lateral colapsable | Variante/caso de uso |
| DS-070 | Menú móvil | Variante/caso de uso |
| DS-071 | Navegación inferior móvil | Variante/caso de uso |

### C-12 · AuraBreadcrumb / AuraTabs

**Propósito:** Navegación contextual.  **DS originales:** 72-74,86.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-072 | Breadcrumbs | Variante/caso de uso |
| DS-073 | Pestañas (tabs) | Variante/caso de uso |
| DS-074 | Subpestañas | Variante/caso de uso |
| DS-086 | Navegación anterior / siguiente | Variante/caso de uso |

### C-13 · AuraMenu / AuraActionBar

**Propósito:** Menús y barras de acciones.  **DS originales:** 75-77.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-075 | Menú desplegable | Variante/caso de uso |
| DS-076 | Menú contextual | Variante/caso de uso |
| DS-077 | Barra de acciones | Variante/caso de uso |

### C-14 · AuraPageContainer / AuraSectionHeader / AuraDivider / AuraSplitPanel / AuraGrid

**Propósito:** Estructura y composición responsive.  **DS originales:** 80-85.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-080 | Contenedor de página | Variante/caso de uso |
| DS-081 | Encabezado de sección | Variante/caso de uso |
| DS-082 | Separadores | Variante/caso de uso |
| DS-083 | Panel dividido | Variante/caso de uso |
| DS-084 | Layout de dos columnas | Variante/caso de uso |
| DS-085 | Layout responsive de tarjetas | Variante/caso de uso |

### C-15 · AuraSearch / AuraWorkspaceSwitcher / AuraAccountSwitcher

**Propósito:** Buscadores y selectores globales.  **DS originales:** 87-89.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-087 | Buscador global | Variante/caso de uso |
| DS-088 | Selector de Workspace | Variante/caso de uso |
| DS-089 | Selector de cuenta o perfil | Variante/caso de uso |

### C-16 · AuraCard

**Propósito:** Tarjeta base, variantes, contenidos de negocio y KPI.  **DS originales:** 90-105,201-202,227,242,248,261,274,296,325.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-090 | Tarjeta básica | Componente base o capacidad propia |
| DS-091 | Tarjeta clicable | Variante/caso de uso |
| DS-092 | Tarjeta con imagen | Variante/caso de uso |
| DS-093 | Tarjeta de perfil | Variante/caso de uso |
| DS-094 | Tarjeta de beneficiario Aura | Variante/caso de uso |
| DS-095 | Tarjeta de token | Variante/caso de uso |
| DS-096 | Tarjeta de resumen numérico | Variante/caso de uso |
| DS-097 | Tarjeta de estadísticas | Variante/caso de uso |
| DS-098 | Tarjeta de acción rápida | Variante/caso de uso |
| DS-099 | Tarjeta expandible | Variante/caso de uso |
| DS-100 | Tarjeta seleccionable | Variante/caso de uso |
| DS-101 | Tarjeta de precio o plan | Variante/caso de uso |
| DS-102 | Tarjeta de pedido | Variante/caso de uso |
| DS-103 | Tarjeta de producto | Variante/caso de uso |
| DS-104 | Tarjeta de estado | Variante/caso de uso |
| DS-105 | Tarjeta vacía | Variante/caso de uso |
| DS-201 | Tarjeta de Aura PERSONA | Variante/caso de uso |
| DS-202 | Tarjeta de Aura PET | Variante/caso de uso |
| DS-227 | Tarjeta de producto | Variante/caso de uso |
| DS-242 | Tarjeta de lote promocional | Variante/caso de uso |
| DS-248 | Tarjeta de orden de producción | Variante/caso de uso |
| DS-261 | Tarjeta de pedido de despacho | Variante/caso de uso |
| DS-274 | Tarjeta de FAQ | Variante/caso de uso |
| DS-296 | Tarjeta de KPI | Variante/caso de uso |
| DS-325 | Tarjetas de beneficios | Variante/caso de uso |

### C-17 · AuraAccordion / AuraCollapsible

**Propósito:** Expansión y colapso.  **DS originales:** 106-107,275.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-106 | Acordeón | Componente base o capacidad propia |
| DS-107 | Panel colapsable | Variante/caso de uso |
| DS-275 | Acordeón de preguntas frecuentes | Variante/caso de uso |

### C-18 · AuraDescriptionList

**Propósito:** Pares clave/valor.  **DS originales:** 108.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-108 | Lista de descripción clave/valor | Componente base o capacidad propia |

### C-19 · AuraAvatar / AuraBadge / AuraChip

**Propósito:** Identificación y etiquetas.  **DS originales:** 109-112.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-109 | Avatar individual | Componente base o capacidad propia |
| DS-110 | Grupo de avatares | Variante/caso de uso |
| DS-111 | Insignias y etiquetas (badges) | Componente base o capacidad propia |
| DS-112 | Chips removibles | Variante/caso de uso |

### C-20 · AuraTooltip / AuraPopover

**Propósito:** Ayuda contextual.  **DS originales:** 113-114.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-113 | Tooltip | Componente base o capacidad propia |
| DS-114 | Popover | Componente base o capacidad propia |

### C-21 · AuraGallery / AuraCarousel / AuraDocumentPreview / AuraQRPreview

**Propósito:** Visualizadores y galerías.  **DS originales:** 115-118,206,218,329,347,353.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-115 | Galería de imágenes | Componente base o capacidad propia |
| DS-116 | Carrusel | Componente base o capacidad propia |
| DS-117 | Vista previa de documento | Variante/caso de uso |
| DS-118 | Vista previa de QR | Variante/caso de uso |
| DS-206 | Visualizador de QR | Variante/caso de uso |
| DS-218 | Vista previa de token físico | Variante/caso de uso |
| DS-329 | Galería de producto | Variante/caso de uso |
| DS-347 | Visor de PDF | Variante/caso de uso |
| DS-353 | Visor de imagen ampliada | Variante/caso de uso |

### C-22 · AuraDataTable

**Propósito:** Tabla base y capacidades configurables.  **DS originales:** 119-133,249,305,309,312.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-119 | Tabla básica | Componente base o capacidad propia |
| DS-120 | Tabla responsive | Variante/caso de uso |
| DS-121 | Tabla con ordenamiento | Variante/caso de uso |
| DS-122 | Tabla con filtros | Variante/caso de uso |
| DS-123 | Tabla con búsqueda | Variante/caso de uso |
| DS-124 | Tabla con paginación | Variante/caso de uso |
| DS-125 | Tabla con selección múltiple | Variante/caso de uso |
| DS-126 | Tabla con acciones por fila | Variante/caso de uso |
| DS-127 | Tabla con columnas configurables | Variante/caso de uso |
| DS-128 | Tabla con filas expandibles | Variante/caso de uso |
| DS-129 | Tabla con edición inline | Variante/caso de uso |
| DS-130 | Tabla con celdas de estado | Variante/caso de uso |
| DS-131 | Tabla con agrupación | Variante/caso de uso |
| DS-132 | Tabla de relaciones | Variante/caso de uso |
| DS-133 | Tabla con datos vacíos | Variante/caso de uso |
| DS-249 | Tabla de lotes de fabricación | Variante/caso de uso |
| DS-305 | Tabla de parámetros | Variante/caso de uso |
| DS-309 | Tabla de usuarios | Variante/caso de uso |
| DS-312 | Tabla de auditoría | Variante/caso de uso |

### C-23 · AuraDataView / AuraRecordDetail / AuraBulkActions

**Propósito:** Vistas y operaciones sobre conjuntos de datos.  **DS originales:** 134-136,140-141.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-134 | Vista de lista / cuadrícula | Variante/caso de uso |
| DS-135 | Vista de detalle de registro | Variante/caso de uso |
| DS-136 | Barra de acciones masivas | Variante/caso de uso |
| DS-140 | Contador de resultados | Variante/caso de uso |
| DS-141 | Historial de cambios por registro | Variante/caso de uso |

### C-24 · AuraImportExport / AuraColumnSelector

**Propósito:** Importación, exportación y columnas.  **DS originales:** 137-139.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-137 | Exportación CSV / Excel | Variante/caso de uso |
| DS-138 | Importación con vista previa | Variante/caso de uso |
| DS-139 | Selector de columnas | Variante/caso de uso |

### C-25 · AuraDialog

**Propósito:** Modal base y variantes, incluido flujo secundario.  **DS originales:** 142-150,153-157.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-142 | Modal informativo | Componente base o capacidad propia |
| DS-143 | Modal de confirmación | Variante/caso de uso |
| DS-144 | Modal destructivo | Variante/caso de uso |
| DS-145 | Modal con formulario | Variante/caso de uso |
| DS-146 | Modal de selección | Variante/caso de uso |
| DS-147 | Modal de vista previa | Variante/caso de uso |
| DS-148 | Modal de creación rápida | Variante/caso de uso |
| DS-149 | Modal anidado controlado | Variante/caso de uso |
| DS-150 | Modal para proceso previo sin perder el actual | Variante/caso de uso |
| DS-153 | Modal de términos legales | Variante/caso de uso |
| DS-154 | Modal de autenticación | Variante/caso de uso |
| DS-155 | Modal de carga o procesamiento | Variante/caso de uso |
| DS-156 | Modal de resultado exitoso | Variante/caso de uso |
| DS-157 | Modal de error recuperable | Variante/caso de uso |

### C-26 · AuraDrawer / AuraBottomSheet

**Propósito:** Paneles laterales e inferiores.  **DS originales:** 151-152.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-151 | Panel lateral (drawer/sheet) | Componente base o capacidad propia |
| DS-152 | Panel inferior móvil | Variante/caso de uso |

### C-27 · AuraUnsavedChangesGuard

**Propósito:** Confirmación de cambios sin guardar.  **DS originales:** 160.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-160 | Confirmación de cambios sin guardar | Variante/caso de uso |

### C-28 · AuraToast / AuraAlert / AuraBanner

**Propósito:** Notificaciones y mensajes.  **DS originales:** 161-167,181.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-161 | Toast de éxito | Componente base o capacidad propia |
| DS-162 | Toast de error | Variante/caso de uso |
| DS-163 | Toast de advertencia | Variante/caso de uso |
| DS-164 | Toast informativo | Variante/caso de uso |
| DS-165 | Banner informativo | Componente base o capacidad propia |
| DS-166 | Alerta inline | Componente base o capacidad propia |
| DS-167 | Error de validación | Variante/caso de uso |
| DS-181 | Confirmación de operación | Variante/caso de uso |

### C-29 · AuraLoading / AuraSkeleton / AuraProgress / AuraStatus

**Propósito:** Estados de carga, progreso y operación.  **DS originales:** 168-173,182-183,250,260,269,280-281,289,293,319,360.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-168 | Pantalla de carga | Variante/caso de uso |
| DS-169 | Skeleton de tarjeta | Variante/caso de uso |
| DS-170 | Skeleton de tabla | Variante/caso de uso |
| DS-171 | Barra de progreso | Componente base o capacidad propia |
| DS-172 | Progreso circular | Variante/caso de uso |
| DS-173 | Indicador de operación en curso | Variante/caso de uso |
| DS-182 | Indicador de cambios pendientes | Variante/caso de uso |
| DS-183 | Indicador de sincronización | Variante/caso de uso |
| DS-250 | Indicador de etapa productiva | Variante/caso de uso |
| DS-260 | Indicador de rechazo o merma | Variante/caso de uso |
| DS-269 | Indicador de entrega | Variante/caso de uso |
| DS-280 | Indicador de prioridad | Variante/caso de uso |
| DS-281 | Indicador de estado de ticket | Variante/caso de uso |
| DS-289 | Indicador de respuesta pendiente | Variante/caso de uso |
| DS-293 | Contador de mensajes sin leer | Variante/caso de uso |
| DS-319 | Indicador de cambios publicados | Variante/caso de uso |
| DS-360 | Indicador de conexión | Variante/caso de uso |

### C-30 · AuraEmptyState / AuraErrorState

**Propósito:** Estados vacíos, errores y restricciones.  **DS originales:** 174-180,190.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-174 | Estado vacío | Variante/caso de uso |
| DS-175 | Estado sin resultados | Variante/caso de uso |
| DS-176 | Estado sin permisos | Variante/caso de uso |
| DS-177 | Estado sin conexión | Variante/caso de uso |
| DS-178 | Página 404 | Variante/caso de uso |
| DS-179 | Página de error general | Variante/caso de uso |
| DS-180 | Estado de mantenimiento | Variante/caso de uso |
| DS-190 | Pantalla de sesión vencida | Variante/caso de uso |

### C-31 · AuraOTPInput / AuraPasswordStrength

**Propósito:** Controles especiales de autenticación.  **DS originales:** 188-189.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-188 | Ingreso de código OTP | Componente base o capacidad propia |
| DS-189 | Indicador de fortaleza de contraseña | Componente base o capacidad propia |

### C-32 · AuraPermissionMatrix / AuraPermissionSelector

**Propósito:** Control visual de permisos.  **DS originales:** 194-196,311.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-194 | Selector de permisos | Variante/caso de uso |
| DS-195 | Matriz de permisos por dominio | Variante/caso de uso |
| DS-196 | Indicador de nivel de acceso | Variante/caso de uso |
| DS-311 | Gestor de roles y permisos | Variante/caso de uso |

### C-33 · AuraQRScanner / AuraCodeInput

**Propósito:** Captura de códigos.  **DS originales:** 207-208,239.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-207 | Escáner QR con cámara | Componente base o capacidad propia |
| DS-208 | Entrada manual de código | Variante/caso de uso |
| DS-239 | Ingreso de código promocional | Variante/caso de uso |

### C-34 · AuraTokenStatus / AuraLevelSelector / AuraExpiryIndicator

**Propósito:** Estados y selección de servicio.  **DS originales:** 209,217,219-220,224,229,234,243-244,251-253,262-263,276,278,303,307.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-209 | Estado de token | Variante/caso de uso |
| DS-217 | Selector de material y color | Variante/caso de uso |
| DS-219 | Selector de Service Level | Variante/caso de uso |
| DS-220 | Indicador de License | Variante/caso de uso |
| DS-224 | Indicador de vencimiento | Variante/caso de uso |
| DS-229 | Selector de variantes | Variante/caso de uso |
| DS-234 | Selector de método de pago | Variante/caso de uso |
| DS-243 | Estado de código promocional | Variante/caso de uso |
| DS-244 | Selector de plan o licencia | Variante/caso de uso |
| DS-251 | Selector de material | Variante/caso de uso |
| DS-252 | Selector de colores | Variante/caso de uso |
| DS-253 | Selector de máquina | Variante/caso de uso |
| DS-262 | Selector de zona de envío | Variante/caso de uso |
| DS-263 | Selector de tarifa paramétrica | Variante/caso de uso |
| DS-276 | Selector de categoría de soporte | Variante/caso de uso |
| DS-278 | Selector de topic | Variante/caso de uso |
| DS-303 | Selector de período | Variante/caso de uso |
| DS-307 | Selector de referencia paramétrica | Variante/caso de uso |

### C-35 · AuraQuantity / AuraChecklist

**Propósito:** Cantidad y lista de verificación.  **DS originales:** 230,257.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-230 | Control de cantidad | Componente base o capacidad propia |
| DS-257 | Checklist de fabricación | Variante/caso de uso |

### C-36 · AuraPriceSummary / AuraTransactionSummary

**Propósito:** Presentación de montos y totales.  **DS originales:** 232,236,241,246.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-232 | Resumen de compra | Variante/caso de uso |
| DS-236 | Detalle de transacción | Variante/caso de uso |
| DS-241 | Detalle de promoción aplicada | Variante/caso de uso |
| DS-246 | Resumen de impuestos y totales | Variante/caso de uso |

### C-37 · AuraFileUpload / AuraAttachmentPreview / AuraImageEditor

**Propósito:** Archivos, adjuntos e imágenes.  **DS originales:** 285-287,341-346.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-285 | Adjunto de mensaje | Variante/caso de uso |
| DS-286 | Subida de archivo | Variante/caso de uso |
| DS-287 | Vista previa de adjunto | Variante/caso de uso |
| DS-341 | Subida de archivo | Componente base o capacidad propia |
| DS-342 | Subida por arrastrar y soltar | Variante/caso de uso |
| DS-343 | Subida de varias imágenes | Variante/caso de uso |
| DS-344 | Recorte de imagen | Variante/caso de uso |
| DS-345 | Editor de avatar | Variante/caso de uso |
| DS-346 | Compresión y vista previa | Variante/caso de uso |

### C-38 · AuraMessageThread

**Propósito:** Mensajes de soporte y notas internas.  **DS originales:** 282-284.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-282 | Conversación tipo hilo | Componente base o capacidad propia |
| DS-283 | Burbuja de mensaje | Variante/caso de uso |
| DS-284 | Mensaje interno de administrador | Variante/caso de uso |

### C-39 · AuraNotificationCenter

**Propósito:** Centro de notificaciones.  **DS originales:** 292,294.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-292 | Centro de notificaciones | Variante/caso de uso |
| DS-294 | Preferencias de notificación | Variante/caso de uso |

### C-40 · AuraChart

**Propósito:** Gráficos y sus variantes.  **DS originales:** 298-302,304.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-298 | Gráfico de líneas | Componente base o capacidad propia |
| DS-299 | Gráfico de barras | Variante/caso de uso |
| DS-300 | Gráfico circular | Variante/caso de uso |
| DS-301 | Gráfico de distribución | Variante/caso de uso |
| DS-302 | Gráfico temporal | Variante/caso de uso |
| DS-304 | Comparación entre períodos | Variante/caso de uso |

### C-41 · AuraJSONViewer / AuraDiffViewer / AuraTimeline

**Propósito:** Inspección de cambios y eventos.  **DS originales:** 268,313-317.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-268 | Timeline de despacho | Variante/caso de uso |
| DS-313 | Visor de detalles JSON | Componente base o capacidad propia |
| DS-314 | Comparador antes/después | Variante/caso de uso |
| DS-315 | Timeline de eventos | Variante/caso de uso |
| DS-316 | Filtros de eventos | Variante/caso de uso |
| DS-317 | Registro de intentos fallidos | Variante/caso de uso |

### C-42 · AuraQRGenerator / AuraPrintQR

**Propósito:** QR para descargar o imprimir.  **DS originales:** 351-352.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-351 | Generador de QR descargable | Componente base o capacidad propia |
| DS-352 | Impresión de QR | Variante/caso de uso |

### C-43 · AuraDragDrop / AuraIconPicker / AuraEmojiPicker / AuraTimezonePicker

**Propósito:** Utilidades de interacción.  **DS originales:** 354-357.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-354 | Reordenamiento drag-and-drop | Componente base o capacidad propia |
| DS-355 | Selector de icono | Variante/caso de uso |
| DS-356 | Selector de emojis | Variante/caso de uso |
| DS-357 | Selector de zona horaria | Variante/caso de uso |

### C-44 · AuraCommandSearch

**Propósito:** Paleta de comandos.  **DS originales:** 361-362.

| DS | Requisito original | Tratamiento |
|---|---|---|
| DS-361 | Atajos de teclado | Componente base o capacidad propia |
| DS-362 | Buscador de comandos | Variante/caso de uso |

## B. Pantallas, procesos y composiciones: NO son componentes del Design System

Se construyen usando las familias anteriores y código específico de cada página. No crear un componente universal para cada proceso de negocio.

### Autenticación y cuenta

| DS | Caso original | Clasificación |
|---|---|---|
| DS-184 | Formulario de login | Pantalla/composición |
| DS-185 | Formulario de registro | Pantalla/composición |
| DS-186 | Recuperación de contraseña | Pantalla/composición |
| DS-187 | Verificación de correo | Pantalla/composición |
| DS-191 | Selector de cuenta USER / CORPORATE | Pantalla/composición |
| DS-192 | Perfil de usuario | Pantalla/composición |
| DS-193 | Editor de perfil | Pantalla/composición |
| DS-197 | Gestión de sesiones | Pantalla/composición |
| DS-198 | Confirmación de acción sensible | Pantalla/composición |
| DS-199 | Vista de actividad de cuenta | Pantalla/composición |
| DS-200 | Panel de consentimiento y privacidad | Pantalla/composición |

### Aura y beneficiarios: pantallas y procesos

| DS | Caso original | Clasificación |
|---|---|---|
| DS-203 | Ficha de beneficiario | Pantalla/composición |
| DS-204 | Editor de información pública/privada | Pantalla/composición |
| DS-205 | Vista de información al escanear | Pantalla/composición |
| DS-210 | Activación de token | Flujo/acción de negocio |
| DS-211 | Flujo de claim pendiente | Flujo/acción de negocio |
| DS-212 | Asignación de beneficiario | Flujo/acción de negocio |
| DS-213 | Cambio de sponsor | Flujo/acción de negocio |
| DS-214 | Reemplazo de token | Flujo/acción de negocio |
| DS-215 | Reposición física de token | Flujo/acción de negocio |
| DS-216 | Historial de tokens | Pantalla/composición |
| DS-221 | Panel de Lumens disponibles | Pantalla/composición |
| DS-222 | Movimientos de wallet/vault | Pantalla/composición |
| DS-223 | Transferencia de Lumens | Flujo/acción de negocio |
| DS-225 | Historial de escaneos | Pantalla/composición |
| DS-226 | Panel de visibilidad de datos | Pantalla/composición |

### Comercio y promociones: pantallas y procesos

| DS | Caso original | Clasificación |
|---|---|---|
| DS-228 | Catálogo de productos | Pantalla/composición |
| DS-231 | Carrito | Pantalla/composición |
| DS-233 | Checkout por pasos | Flujo/acción de negocio |
| DS-235 | Estado de pago | Pantalla/composición |
| DS-237 | Comprobante descargable | Flujo/acción de negocio |
| DS-238 | Historial de compras | Pantalla/composición |
| DS-240 | Validación de promoción | Flujo/acción de negocio |
| DS-245 | Tabla de precios | Pantalla/composición |
| DS-247 | Confirmación de compra | Flujo/acción de negocio |

### Producción y despachos: pantallas y procesos

| DS | Caso original | Clasificación |
|---|---|---|
| DS-254 | Agrupador de trabajos compatibles | Pantalla/composición |
| DS-255 | Panel de capacidad de producción | Pantalla/composición |
| DS-256 | Vista de prioridades | Pantalla/composición |
| DS-258 | Registro de unidades producidas | Flujo/acción de negocio |
| DS-259 | Control de calidad | Pantalla/composición |
| DS-264 | Creación rápida de zona o precio | Flujo/acción de negocio |
| DS-265 | Asignación de comuna a zona | Flujo/acción de negocio |
| DS-266 | Formulario de dirección | Pantalla/composición |
| DS-267 | Etiqueta de envío | Pantalla/composición |
| DS-270 | Panel de seguimiento | Pantalla/composición |
| DS-271 | Gestión de devoluciones | Flujo/acción de negocio |

### Soporte: pantallas y procesos

| DS | Caso original | Clasificación |
|---|---|---|
| DS-272 | Centro de ayuda | Pantalla/composición |
| DS-273 | Buscador de FAQ | Pantalla/composición |
| DS-277 | Formulario de ticket | Pantalla/composición |
| DS-279 | Asunto editable sugerido | Pantalla/composición |
| DS-288 | Historial de tickets del usuario | Pantalla/composición |
| DS-290 | Acción cerrar/reabrir ticket | Pantalla/composición |
| DS-291 | Resolución de ticket | Pantalla/composición |

### Administración y auditoría: pantallas y procesos

| DS | Caso original | Clasificación |
|---|---|---|
| DS-295 | Dashboard administrativo | Pantalla/composición |
| DS-297 | Filtros globales | Pantalla/composición |
| DS-306 | Editor de valor paramétrico | Pantalla/composición |
| DS-308 | Creación rápida de parámetro | Flujo/acción de negocio |
| DS-310 | Ficha administrativa de cuenta | Pantalla/composición |
| DS-318 | Panel de configuración del sistema | Pantalla/composición |

### Landing y contenido: secciones de página

| DS | Caso original | Clasificación |
|---|---|---|
| DS-320 | Hero principal | Pantalla/composición |
| DS-321 | Bloque de propuesta de valor | Pantalla/composición |
| DS-322 | Bloque de características | Pantalla/composición |
| DS-323 | Bloque imagen + texto | Pantalla/composición |
| DS-324 | Sección de funcionamiento por pasos | Pantalla/composición |
| DS-326 | Sección de productos | Pantalla/composición |
| DS-327 | Comparador de planes | Pantalla/composición |
| DS-328 | Testimonios | Pantalla/composición |
| DS-330 | Sección de preguntas frecuentes | Pantalla/composición |
| DS-331 | Llamado a la acción (CTA) | Pantalla/composición |
| DS-332 | Formulario de contacto | Pantalla/composición |
| DS-333 | Formulario de newsletter | Pantalla/composición |
| DS-334 | Banner promocional | Pantalla/composición |
| DS-335 | Contador o estadística pública | Pantalla/composición |
| DS-336 | Enlaces a redes sociales | Pantalla/composición |
| DS-337 | Selector de idioma | Pantalla/composición |
| DS-338 | Aviso de cookies | Pantalla/composición |
| DS-339 | Páginas legales | Pantalla/composición |
| DS-340 | Pantalla de bienvenida | Pantalla/composición |

### Utilidades y acciones de aplicación

| DS | Caso original | Clasificación |
|---|---|---|
| DS-348 | Descarga de documento | Flujo/acción de negocio |
| DS-349 | Copiar enlace | Pantalla/composición |
| DS-350 | Compartir contenido | Pantalla/composición |
| DS-358 | Formato de fechas y horas | Utilidad de formato (función, no componente) |
| DS-359 | Formato de moneda | Utilidad de formato (función, no componente) |

## C. Decisiones de implementación y aprobación

1. **No generar archivos automáticamente a partir del catálogo.** Crear únicamente lo requerido por la pantalla en desarrollo.
2. **Una tarjeta, una tabla y un modal son bases reutilizables.** Sus contenidos y variaciones no justifican componentes distintos por defecto.
3. **Las composiciones de dominio** (beneficiario, pedido, token, ticket) pueden convertirse en componentes especializados solo si su reutilización real o complejidad lo exige.
4. **Los estados de guardado, validación y activación son operaciones distintas.** El Design System no ejecuta procesos de negocio.
5. **El UI Kit prueba variantes y comportamiento** directamente en su `page.tsx`, salvo excepción técnica fundada.
6. **No cambiar los DS históricos.** Este documento conserva los 378 identificadores y los asigna una sola vez a una familia o composición.
7. **Aprobación:** validar diseño, responsive, accesibilidad y funcionamiento antes de marcar `[D]`; el estado `[X]` se reserva para uso aprobado en pantallas reales, si se mantiene esa convención.

## D. Próximo trabajo

- Finalizar DS-065 únicamente si se confirma una necesidad concreta de texto enriquecido.
- Cambiar de ámbito y desarrollar pantallas reales con los componentes existentes.
- Revisar y actualizar rutas y estados de los componentes implementados en una auditoría posterior, sin inventar aprobaciones.
