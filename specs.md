# Especificaciones de KeyStone ERP/CRM – Versión 2.0

## 1. Descripción General

**KeyStone** es una aplicación SPA (Single Page Application) que implementa un sistema integrado de gestión empresarial (ERP) y gestión de relaciones con clientes (CRM) para la empresa de construcción **TCPansip**. La aplicación permite administrar proyectos de obra, clientes, personal, inventario, almacén, finanzas y comunicaciones internas mediante una interfaz moderna basada en **Material Design 3**.

La aplicación soporta **cuatro roles de usuario** con permisos diferenciados, autenticación mediante credenciales, y una arquitectura modular basada en los principios **MVC (Modelo-Vista-Controlador)** y **SOLID**.

---

## 2. Arquitectura del Sistema

La aplicación sigue una arquitectura **MVC estricta** con inyección de dependencias mediante un contenedor IoC (Inversión de Control) propio. Cada capa está claramente separada y las dependencias fluyen de fuera hacia dentro (DIP).

### 2.1 Capas de la arquitectura

| Capa | Responsabilidad | Ubicación |
|------|-----------------|-----------|
| **Modelos** | Encapsulan las reglas de negocio y la validación de datos. Heredan de `BaseModel`. | `models/` |
| **Vistas** | Construyen la interfaz de usuario a partir de datos. No contienen lógica de negocio. Heredan de `BaseView`. | `views/` |
| **Controladores** | Orquestan la interacción entre modelos y vistas. Heredan de `BaseController`. Reciben las dependencias por inyección. | `controllers/` |
| **Servicios** | Proporcionan acceso a datos, autenticación, permisos y lógica financiera. Implementan interfaces. | `services/` |
| **Formularios** | Definen la estructura de los formularios mediante un patrón **Schema-Driven** (archivos JSON) y una clase `BaseForm`. | `forms/` |
| **Infraestructura** | Contenedor IoC, Router SPA, EventBus. | `core/` |

### 2.2 Principios SOLID aplicados

| Principio | Aplicación |
|-----------|------------|
| **S – Responsabilidad Única** | Cada clase tiene una única razón para cambiar. Los controladores no construyen HTML, las vistas no acceden a datos, los modelos solo contienen reglas de negocio. |
| **O – Abierto/Cerrado** | Los permisos se configuran externamente en `config/permissions.js`. Los formularios se definen mediante archivos JSON que `FormFactory` carga sin modificar código. |
| **L – Sustitución de Liskov** | Los modelos heredan de `BaseModel` y todos implementan `validate()`. Los servicios de datos implementan `IDataService`. Los controladores heredan de `BaseController`. |
| **I – Segregación de Interfaces** | Las interfaces (`IDataService`, `IAuthService`, `IView`) son mínimas y específicas para cada propósito. |
| **D – Inversión de Dependencias** | Todas las dependencias se inyectan a través del contenedor IoC. Los controladores dependen de abstracciones, no de implementaciones concretas. |

---

## 3. Stack Tecnológico

### 3.1 Frontend

| Tecnología | Uso |
|------------|-----|
| **JavaScript (ES6+)** | Lenguaje principal con módulos nativos (ES Modules) |
| **Material Web Components** | Componentes de UI: botones, diálogos, campos de texto, selects, tabs, **data pickers** |
| **FontAwesome 6** | Iconografía |
| **CSS3** | Estilos propios con variables CSS |
| **Google Fonts** | Tipografías: Inter, Montserrat, Plus Jakarta Sans |
| **Moment.js** | Cálculo de fechas (fecha final de tareas a partir de fecha de inicio + duración) |

### 3.2 Backend (simulado)

| Componente | Descripción |
|------------|-------------|
| **MockDataService** | Simula una API REST con datos en memoria |
| **MockAuthService** | Simula autenticación con usuarios predefinidos |
| **FinanceService** | Cálculos financieros (presupuestos, costes, facturación) |
| **StockService** | Gestión de inventario y movimientos de almacén |

### 3.3 Infraestructura propia

| Componente | Función |
|------------|---------|
| **Container** | Contenedor IoC para inyección de dependencias |
| **Router** | Enrutador SPA basado en hash (#) |
| **EventBus** | Sistema de eventos para comunicación desacoplada |

---

## 4. Estructura del Proyecto

```
app/
├── index.html
├── main.js
├── core/
│   ├── Container.js
│   ├── Router.js
│   └── EventBus.js
├── interfaces/
│   ├── IDataService.js
│   ├── IAuthService.js
│   └── IView.js
├── services/
│   ├── MockDataService.js
│   ├── MockAuthService.js
│   ├── FinanceService.js
│   ├── StockService.js
│   └── PermissionService.js
├── config/
│   └── permissions.js
├── models/
│   ├── BaseModel.js
│   ├── Cliente.js
│   ├── Proyecto.js
│   ├── Tarea.js
│   ├── ParteTrabajo.js
│   ├── Inventario.js
│   ├── Almacen.js
│   └── MaterialObra.js
├── controllers/
│   ├── BaseController.js
│   ├── ClienteController.js
│   ├── TareaController.js
│   ├── MaterialController.js
│   ├── AlmacenController.js
│   ├── MaterialObraController.js
│   ├── RequisicionController.js
│   ├── dashboard/
│   │   ├── DashboardAdminController.js
│   │   ├── DashboardArquitectoController.js
│   │   ├── DashboardGerenteController.js
│   │   └── DashboardCapatazController.js
│   └── proyecto/
│       ├── ProyectoController.js
│       ├── ProyectoDetailController.js
│       ├── ProyectoFinanzasController.js
│       ├── ProyectoOperacionesController.js
│       ├── ProyectoPlanificacionController.js
│       ├── ProyectoEjecucionController.js
│       └── ProyectoRequisicionController.js
├── views/
│   ├── BaseView.js
│   ├── AuthView.js
│   ├── dashboard/
│   │   ├── DashboardAdminView.js
│   │   ├── DashboardArquitectoView.js
│   │   ├── DashboardGerenteView.js
│   │   └── DashboardCapatazView.js
│   ├── proyecto/
│   │   ├── ProyectoView.js
│   │   └── ProyectoDetailView.js
│   ├── material/
│   │   ├── InventarioView.js
│   │   ├── AlmacenView.js
│   │   └── MaterialObraView.js
│   └── components/
│       ├── ModalView.js
│       ├── ToastView.js
│       ├── FormBuilder.js
│       └── TableRenderer.js
├── forms/
│   ├── BaseForm.js
│   ├── FormFactory.js
│   └── schemas/
│       ├── cliente.json
│       ├── proyecto.json
│       ├── tarea.json
│       ├── parteTrabajo.json
│       ├── inventario.json
│       ├── almacen.json
│       ├── materialObra.json
│       └── requisicion.json
├── router/
│   └── routes.js
├── theme/
│   └── (archivos CSS)
└── utils/
    └── (format.js, storage.js, toast.js, etc.)
```

---

## 5. Modelos de Datos

### 5.1 BaseModel (`models/BaseModel.js`)

Clase base abstracta para todos los modelos. Obliga a implementar el método `validate()`.

```javascript
export class BaseModel {
    constructor(data = {}) { Object.assign(this, data); }
    validate() { return []; }  // Retorna array de errores
}
```

### 5.2 Cliente (`models/Cliente.js`)

| Campo | Tipo | Validación |
|-------|------|------------|
| `nombre` | string | Mínimo 2 caracteres |
| `email` | string | Formato de email válido |
| `telefono` | string | Opcional |
| `estado_captacion` | enum | `contacto`, `interesado`, `considerando`, `intencion`, `compra` |

**Nota:** Los clientes **no** tienen campo `empresa`.

### 5.3 Proyecto (`models/Proyecto.js`)

| Campo | Tipo | Validación |
|-------|------|------------|
| `nombre` | string | Mínimo 2 caracteres |
| `cliente_id` | string (FK) | Referencia a Cliente |
| `fase` | enum | `planificacion`, `ejecucion`, `cerrado` |
| `estado` | enum | `activo`, `inactivo` |
| `fecha_inicio` | date | Fecha válida |
| `descripcion` | string | Opcional |
| `ubicacion` | string | Dirección de la obra |
| `referencia_catastral` | string | Referencia catastral |

**Reglas de negocio:**
- Cada vez que se adjunta un presupuesto, gasto, requisición, factura o parte de trabajo al proyecto, se actualiza su **estado financiero** (costes reales, presupuesto consumido, etc.).
- `puedePasarAEjecucion(presupuestosAprobados)`: requiere al menos un presupuesto aprobado.
- `puedeCerrarse()`: solo si está en fase `ejecucion`.

### 5.4 Tarea (`models/Tarea.js`)

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `nombre` | string | Mínimo 2 caracteres |
| `proyecto_id` | string (FK) | Proyecto al que pertenece |
| `tipo` | enum | `planificacion`, `ejecucion` |
| `estado` | enum | `pendiente`, `en_progreso`, `completada` |
| `fecha_inicio` | date | Fecha de inicio |
| `duracion_dias` | number | Duración en días laborables |
| `fecha_fin` | date | **Calculada** con Moment.js: `fecha_inicio + duracion_dias` |
| `dependencias` | array[string] | IDs de tareas de las que depende (relación FS – Finish-to-Start) |

**Reglas de negocio:**
- Una tarea puede tener **una, varias o ninguna** dependencia de otras tareas (relación FS: la tarea no puede empezar hasta que sus predecesoras estén completadas).
- Las tareas de tipo `ejecucion` pueden tener **partes de trabajo** asociados.

### 5.5 ParteTrabajo (`models/ParteTrabajo.js`)

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `tarea_id` | string (FK) | Tarea a la que pertenece |
| `trabajadores_ids` | array[string] | Uno o varios trabajadores asignados |
| `duracion` | enum | `1_dia`, `1_semana` (5 días laborables) |
| `fecha_inicio` | date | Fecha de inicio del parte |
| `fecha_fin` | date | Calculada: `fecha_inicio + duracion` |
| `coste_mano_obra` | number | Calculado: coste diario del trabajador × número de días |
| `coste_materiales` | number | Materiales consumidos (opcional) |

**Reglas de negocio:**
- Un parte de trabajo **contribuye al coste del proyecto** sumando el coste de mano de obra (coste diario del trabajador × número de días).
- El coste total de la tarea es la suma de los costes de todos sus partes de trabajo.
- Las partes de trabajo solo pueden crearse para tareas de tipo `ejecucion`.

### 5.6 Inventario (`models/Inventario.js`)

Es el **catálogo completo** de todos los materiales que se pueden pedir.

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `material_id` | string | ID único del material |
| `name` | string | Nombre del material (mín. 2 caracteres) |
| `category` | string | Categoría |
| `subcategory` | string | Subcategoría |
| `supplier_sku` | string | SKU del proveedor |
| `provider_id` | string | ID del proveedor |
| `unit_measure` | string | Unidad de medida |
| `coste` | number | Coste unitario (> 0) |
| `beneficio` | number | Margen de beneficio (0-100%) |
| `location_id` | string | ID de ubicación |
| `cantidad_almacen` | number | Cantidad en almacén |
| `cantidad_obra` | number | Cantidad en obra |
| `stock_available` | number | Stock disponible |
| `stock_minimum` | number | Stock mínimo |
| `lead_time_days` | number | Tiempo de entrega en días |
| `observaciones` | string | Observaciones |

### 5.7 Almacen (`models/Almacen.js`)

Representa los materiales que están **físicamente en el almacén**. Está vinculado a una requisición.

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `inventario_id` | string (FK) | Referencia al material en inventario |
| `requisicion_id` | string (FK) | Requisición de origen |
| `cantidad` | number | Cantidad en almacén |
| `ubicacion` | string | Ubicación dentro del almacén |

### 5.8 MaterialObra (`models/MaterialObra.js`)

Representa los materiales que están **en la obra**. Está vinculado a una requisición.

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `inventario_id` | string (FK) | Referencia al material en inventario |
| `requisicion_id` | string (FK) | Requisición de origen |
| `proyecto_id` | string (FK) | Proyecto al que se asigna |
| `cantidad` | number | Cantidad en obra |

### 5.9 Requisicion (`models/Requisicion.js`)

Representa los pedidos de materiales

| Campo | Tipo | Descripción |
|-------|------|-------------|
| 'requisicion_id' |string (PK) | ID único |
| `fecha_pedido` | date | Fecha de pedido|
| `fecha_recepcion | date | Fecha de recepcion |
| `factura_id | string (FK) | ID único de la factura asociada|
| `proyecto_id` | string (FK)| ID único del proyecto asociado |
| `tarea_id` | string (FK)| ID único de la tarea asociada|
| `observaciones` | string | Observaciones |

---

## 6. Sistema de Autenticación y Autorización

### 6.1 Roles de usuario

| Rol | Permisos |
|-----|----------|
| **Administrador** | Todos los permisos en todos los recursos |
| **Gerente** | Solo lectura en todos los recursos |
| **Arquitecto** | CRUD completo en proyectos, tareas, documentos, presupuestos, facturas, gastos, beneficios, requisiciones |
| **Jefe de Obra (Capataz)** | CRUD completo en inventario, almacén, requisiciones, tareas, partes de trabajo. |

### 6.2 Usuarios de prueba

| Email | Contraseña | Rol |
|-------|-----------|-----|
| admin@keystone.com | admin| Administrador |
| gerente@keystone.com | gerente| Gerente |
| arquitecto@keystone.com | arquitecto| Arquitecto |
| capataz@keystone.com | 123456 | capataz |

---

## 7. Vistas y Componentes

### 7.1 Jerarquía de Vistas

Todas las vistas heredan de `BaseView`, que proporciona el acceso al `root` del DOM y el método `showLoading()`.

- `AuthView`: pantalla de inicio de sesión.
- **Dashboards** (por rol):
  - `DashboardAdminView`: muestra KPIs de todos los roles.
  - `DashboardGerenteView`: KPIs financieros globales.
  - `DashboardArquitectoView`: estado de proyectos.
  - `DashboardCapatazView`: tareas completadas/en ejecución/pendientes.
- **Proyecto**:
  - `ProyectoView`: lista de proyectos.
  - `ProyectoDetailView`: ficha de proyecto con pestañas.
- **Materiales**:
  - `InventarioView`: catálogo completo de materiales.
  - `AlmacenView`: vista de almacén.
  - `MaterialObraView`: vista de material en obra.
- **Componentes reutilizables**:
  - `ModalView`, `ToastView`, `FormBuilder`, `TableRenderer`.

### 7.2 Formularios (Schema-Driven Pattern)

Los formularios se construyen mediante `FormFactory`, que carga archivos **JSON** desde `forms/schemas/`. Cada JSON define campos, tipos, validaciones y opciones. `BaseForm` es la clase base que proporciona `validateAndShowErrors`. Esto permite añadir nuevos formularios sin modificar código JavaScript, solo creando un nuevo archivo JSON.

Ejemplo de esquema JSON para Cliente (`cliente.json`):

```json
{
  "title": "Cliente",
  "fields": [
    { "name": "nombre", "label": "Nombre", "type": "text", "required": true, "min": 2 },
    { "name": "email", "label": "Email", "type": "email" },
    { "name": "telefono", "label": "Teléfono", "type": "text" },
    { "name": "estado_captacion", "label": "Estado", "type": "select", "options": [
      { "value": "contacto", "label": "Contacto" },
      { "value": "interesado", "label": "Interesado" },
      { "value": "considerando", "label": "Considerando" },
      { "value": "intencion", "label": "Intención" },
      { "value": "compra", "label": "Compra" }
    ]}
  ]
}
```

---

## 8. Controladores

### 8.1 Jerarquía de Controladores

Todos los controladores heredan de `BaseController`, que proporciona métodos comunes como `validateAndShowErrors()`.

- **Dashboards**: `DashboardAdminController`, `DashboardArquitectoController`, `DashboardGerenteController`, `DashboardCapatazController`.
- **Proyecto**: `ProyectoController` (lista), `ProyectoDetailController` (ficha), `ProyectoFinanzasController`, `ProyectoOperacionesController`, `ProyectoPlanificacionController`, `ProyectoEjecucionController`, `ProyectoRequisicionController`.
- **Materiales**: `InventarioController`, `AlmacenController`, `MaterialObraController`.
- **Otros**: `ClienteController`, `TareaController`, `RequisicionController`.

### 8.2 Inyección de Dependencias

Cada controlador recibe sus dependencias (servicios, vistas) a través del constructor. El contenedor IoC se encarga de instanciarlos y resolver las dependencias.

---

## 9. Rutas de la Aplicación

| Ruta | Controlador | Vista |
|------|-------------|-------|
| `#/dashboard` | Dashboard según rol | Dashboard según rol |
| `#/proyectos` | ProyectoController | ProyectoView |
| `#/proyecto/:id` | ProyectoDetailController | ProyectoDetailView |
| `#/clientes` | ClienteController | GenericListView |
| `#/materiales` | InventarioController | InventarioView |
| `#/almacen` | AlmacenController | AlmacenView |
| `#/material_obra` | MaterialObraController | MaterialObraView |
| `#/requisiciones` | RequisicionController | GenericListView |
| `#/presupuestos` | PresupuestoController | GenericListView |
| `#/facturas` | FacturaController | GenericListView |
| `#/gastos` | GastoController | GenericListView |
| `#/beneficios` | BeneficioController | GenericListView |
| `#/alertas` | AlertaController | GenericListView |
| `#/mensajes` | MensajeController | GenericListView |

---

## 10. Lógica de Negocio – Actualización Financiera

Cada vez que se **crea, edita o elimina** un presupuesto, gasto, requisición, factura o parte de trabajo vinculado a un proyecto, se dispara una actualización del estado financiero del proyecto:

- **Coste Real**: suma de costes de todos los partes de trabajo (mano de obra + materiales) + gastos registrados.
- **Presupuesto Total**: suma de presupuestos aprobados.
- **Facturado**: suma de facturas emitidas (no anuladas).
- **Pendiente**: coste real – facturado (mínimo 0).
- **Beneficio Esperado**: presupuesto total – coste estimado.

Esta lógica se implementa en `FinanceService` y se invoca desde los controladores correspondientes tras cada operación CRUD.

---

## 11. Cálculo de Fechas con Moment.js

- Las tareas reciben una **fecha de inicio** y una **duración en días laborables**.
- La **fecha de finalización** se calcula automáticamente: `moment(fecha_inicio).add(duracion_dias, 'days')`.
- Los partes de trabajo tienen una duración predefinida (`1_dia` o `1_semana`) y su fecha de fin se calcula de igual forma.
- Para el manejo de dependencias FS, la fecha de inicio de una tarea debe ser posterior a la fecha de fin de sus tareas predecesoras.

---

## 12. Sistema de Temas
- **Material 3 Tema Azul**.
- **Tema claro** por defecto.
- **Tema oscuro** activable mediante la clase `.dark` en `<html>`.
- El cambio de tema se realiza desde el menú de usuario (opción "Cambiar tema") y se persiste en `localStorage`.
- Los archivos de tema están organizados en `theme/` con separación de responsabilidades (variables, layout, tipografía, componentes).

---

## 13. Preparación para Producción

La aplicación está preparada para migrar a **Supabase** (PostgreSQL + API REST) sustituyendo:

- `MockDataService` → `SupabaseDataService` (implementando `IDataService`)
- `MockAuthService` → `AuthService` con `@supabase/supabase-js`

El cambio solo requiere modificar las factorías en `main.js` para instanciar los servicios reales.

---

**Versión del documento**: 2.0  
**Fecha**: 26 de mayo de 2026  
**Aplicación**: KeyStone ERP/CRM v2.0