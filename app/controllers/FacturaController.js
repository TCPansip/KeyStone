import { BaseListController } from './BaseListController.js';
import { DependentSelectManager } from '../utils/DependentSelectManager.js';
import facturaListConfig from '../config/lists/factura.json' with { type: 'json' };
import facturaDetailConfig from '../config/detail/factura.json' with { type: 'json' };
import facturaSchema from '../forms/schemas/factura.json' with { type: 'json' };

export class FacturaController extends BaseListController {
    constructor(container) {
        super(container);
        this.entityName = 'Factura';
        this.listConfig = JSON.parse(JSON.stringify(facturaListConfig));
        const importeCol = this.listConfig.columns.find(c => c.key === 'importe');
        if (importeCol) importeCol.formatter = (v) => (v / 100).toFixed(0) + ' €';
        const pagadaCol = this.listConfig.columns.find(c => c.key === 'pagada');
        if (pagadaCol) pagadaCol.formatter = (v) => v
            ? '<span class="px-3 py-1.5 rounded-full text-sm font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300">Pagada</span>'
            : '<span class="px-3 py-1.5 rounded-full text-sm font-semibold bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300">Pendiente</span>';
        this.detailConfig = JSON.parse(JSON.stringify(facturaDetailConfig));
        this.detailConfig.formatters = {
            'importe': (v) => (v / 100).toFixed(0) + ' €',
            'pagada': (v) => v ? 'Sí' : 'No'
        };
        this.formSchema = null;
    }

    async getData() { return this.dataService.getFacturas(); }

    async enrichData(data) {
        const [presupuestos, proyectos] = await Promise.all([
            this.dataService.getPresupuestos(),
            this.dataService.getProjects()
        ]);
        return data.map(f => {
            const presupuesto = presupuestos.find(p => p.id === f.presupuesto_id);
            const proyecto = presupuesto ? proyectos.find(p => p.id === presupuesto.proyecto) : null;
            return {
                ...f,
                proyecto_nombre: proyecto ? proyecto.nombre : (f.proyecto || '')
            };
        });
    }

    async deleteItem(id) { await this.dataService.deleteFactura(id); }
    async addItem(data) {
        data.importe = Math.round(parseFloat(data.importe) * 100);
        data.pagada = data.pagada === 'true';
        await this.dataService.addFactura(data);
    }
    async updateItem(id, data) {
        if (data.importe) data.importe = Math.round(parseFloat(data.importe) * 100);
        if (data.pagada !== undefined) data.pagada = data.pagada === true || data.pagada === 'true';
        await this.dataService.updateFactura(id, data);
    }

    async showForm() {
        if (!this.formSchema) {
            const schema = JSON.parse(JSON.stringify(facturaSchema));
            const projects = await this.dataService.getProjects();
            const proyectoField = schema.fields.find(f => f.name === 'proyecto');
            if (proyectoField) {
                proyectoField.options = projects.filter(p => p.estado === 'activo').map(p => ({ value: p.id, label: p.nombre }));
            }
            this.formSchema = schema;
        }
        super.showForm();
        setTimeout(() => this.setupDependentSelects(), 50);
    }

    async prepareDetailSchema(item) {
        const schemaFields = JSON.parse(JSON.stringify(facturaSchema)).fields;
        const [projects, presupuestos] = await Promise.all([
            this.dataService.getProjects(),
            this.dataService.getPresupuestos()
        ]);
        const proyectoField = schemaFields.find(f => f.name === 'proyecto');
        if (proyectoField) {
            proyectoField.options = projects.filter(p => p.estado === 'activo').map(p => ({ value: p.id, label: p.nombre }));
        }
        const presupuestoField = schemaFields.find(f => f.name === 'presupuesto_id');
        if (presupuestoField) {
            presupuestoField.options = presupuestos.filter(p => p.proyecto === item.proyecto).map(p => ({ value: p.id, label: p.concepto }));
        }
        return schemaFields;
    }

    async afterShowDetail(item) {
        this.setupDependentSelects();
    }

    setupDependentSelects() {
        new DependentSelectManager({
            parentSelector: 'select[name="proyecto"]',
            childSelector: 'select[name="presupuesto_id"]',
            fetchOptions: async (proyectoId) => {
                const presupuestos = await this.dataService.getPresupuestos();
                return presupuestos.filter(p => p.proyecto === proyectoId).map(p => ({ value: p.id, label: p.concepto }));
            },
            initialParentValue: null,
            initialChildValue: null
        });
    }
}