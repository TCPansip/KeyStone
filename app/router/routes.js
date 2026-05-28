import { AuthController } from '../controllers/AuthController.js';
import { DashboardController } from '../controllers/DashboardController.js';
import { ClienteController } from '../controllers/ClienteController.js';
import { ProyectoController } from '../controllers/proyecto/ProyectoController.js';
import { ProyectoDetailController } from '../controllers/proyecto/ProyectoDetailController.js';
import { MaterialController } from '../controllers/MaterialController.js';
import { ParteTrabajoController } from '../controllers/ParteTrabajoController.js';
import { RequisicionController } from '../controllers/RequisicionController.js';
import { AlmacenController } from '../controllers/AlmacenController.js';
import { MaterialObraController } from '../controllers/MaterialObraController.js';
import { PresupuestoController } from '../controllers/PresupuestoController.js';
import { FacturaController } from '../controllers/FacturaController.js';
import { GastoController } from '../controllers/GastoController.js';
import { TrabajadorController } from '../controllers/TrabajadorController.js';
import { PlanificacionController } from '../controllers/PlanificacionController.js';
import { EjecucionController } from '../controllers/EjecucionController.js';
import { ContratoController } from '../controllers/ContratoController.js';
import { PlanoController } from '../controllers/PlanoController.js';
import { GaleriaController } from '../controllers/GaleriaController.js';

export const routes = [
    { path: '/login', controller: AuthController, permission: null, public: true, title: 'Iniciar Sesión' },
    { path: '/dashboard', controller: DashboardController, permission: 'dashboard', title: 'Dashboard' },
    { path: '/proyectos', controller: ProyectoController, permission: 'proyectos', title: 'Proyectos' },
    { path: '/proyectos/:id', controller: ProyectoDetailController, permission: 'proyectos', title: 'Proyecto' },
    { path: '/planificacion', controller: PlanificacionController, permission: 'planificacion', title: 'Planificación' },
    { path: '/ejecucion', controller: EjecucionController, permission: 'ejecucion', title: 'Ejecución' },
    { path: '/clientes', controller: ClienteController, permission: 'clientes', title: 'Clientes' },
    { path: '/materiales', controller: MaterialController, permission: 'materiales', title: 'Materiales' },
    { path: '/partes_trabajo', controller: ParteTrabajoController, permission: 'partes_trabajo', title: 'Partes de Trabajo' },
    { path: '/requisiciones', controller: RequisicionController, permission: 'requisiciones', title: 'Requisiciones' },
    { path: '/almacen', controller: AlmacenController, permission: 'almacen', title: 'Almacén' },
    { path: '/material_obra', controller: MaterialObraController, permission: 'material_obra', title: 'Material en Obra' },
    { path: '/presupuestos', controller: PresupuestoController, permission: 'presupuestos', title: 'Presupuestos' },
    { path: '/facturas', controller: FacturaController, permission: 'facturas', title: 'Facturas' },
    { path: '/gastos', controller: GastoController, permission: 'gastos', title: 'Gastos' },
    { path: '/trabajadores', controller: TrabajadorController, permission: 'trabajadores', title: 'Trabajadores' },
    { path: '/contratos', controller: ContratoController, permission: 'contratos', title: 'Contratos' },
    { path: '/planos', controller: PlanoController, permission: 'planos', title: 'Planos' },
    { path: '/galeria', controller: GaleriaController, permission: 'galeria', title: 'Galería' },
];