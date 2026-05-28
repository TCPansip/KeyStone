import { BaseListController } from './BaseListController.js';
import presupuestoListConfig from '../config/lists/presupuesto.json' with { type: 'json' };
import presupuestoDetailConfig from '../config/detail/presupuesto.json' with { type: 'json' };
import presupuestoSchema from '../forms/schemas/presupuesto.json' with { type: 'json' };

export class PresupuestoController extends BaseListController {
    constructor(container) {
        super(container);
        this.entityName = 'Presupuesto';
        this.listConfig = JSON.parse(JSON.stringify(presupuestoListConfig));
        const importeCol = this.listConfig.columns.find(c => c.key === 'importe');
        if (importeCol) importeCol.formatter = (v) => (v / 100).toFixed(0) + ' €';
        this.detailConfig = JSON.parse(JSON.stringify(presupuestoDetailConfig));
        this.detailConfig.formatters = { 'importe': (v) => (v / 100).toFixed(0) + ' €' };
        this.formSchema = null;
    }

    async getData() {
        const [presupuestos, proyectos] = await Promise.all([
            this.dataService.getPresupuestos(),
            this.dataService.getProjects()
        ]);
        return presupuestos.map(p => ({
            ...p,
            proyecto_nombre: proyectos.find(proj => proj.id === p.proyecto)?.nombre || p.proyecto
        }));
    }

    async deleteItem(id) { await this.dataService.deletePresupuesto(id); }
    async addItem(data) {
        data.importe = Math.round(parseFloat(data.importe) * 100);
        await this.dataService.addPresupuesto(data);
    }
    async updateItem(id, data) {
        if (data.importe) data.importe = Math.round(parseFloat(data.importe) * 100);
        await this.dataService.updatePresupuesto(id, data);
    }

    async showForm() {
        if (!this.formSchema) {
            const schema = JSON.parse(JSON.stringify(presupuestoSchema));
            const proyectos = await this.dataService.getProjects();
            schema.fields.find(f => f.name === 'proyecto').options = proyectos
                .filter(p => p.estado === 'activo')
                .map(p => ({ value: p.id, label: p.nombre }));
            this.formSchema = schema;
        }
        super.showForm();
    }
}