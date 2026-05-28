import { BaseListController } from './BaseListController.js';
import requisicionListConfig from '../config/lists/requisicion.json' with { type: 'json' };
import requisicionDetailConfig from '../config/detail/requisicion.json' with { type: 'json' };
import requisicionSchema from '../forms/schemas/requisicion.json' with { type: 'json' };

export class RequisicionController extends BaseListController {
    constructor(container) {
        super(container);
        this.entityName = 'Requisicion';
        this.listConfig = JSON.parse(JSON.stringify(requisicionListConfig));
        const estadoCol = this.listConfig.columns.find(c => c.key === 'estado');
        if (estadoCol) estadoCol.formatter = (v) => `<span class="px-3 py-1.5 rounded-full text-sm font-semibold ${v === 'aprobada' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300' : 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300'}">${v}</span>`;
        this.detailConfig = requisicionDetailConfig;
        this.formSchema = null;
    }

    async getData() { return await this.dataService.getRequisiciones(); }
    async deleteItem(id) { await this.dataService.deleteRequisicion(id); }
    async addItem(data) {
        data.cantidad = parseInt(data.cantidad) || 0;
        await this.dataService.addRequisicion(data);
    }
    async updateItem(id, data) {
        if (data.cantidad) data.cantidad = parseInt(data.cantidad);
        await this.dataService.updateRequisicion(id, data);
    }

    async showForm() {
        if (!this.formSchema) {
            const schema = JSON.parse(JSON.stringify(requisicionSchema));
            const proyectos = await this.dataService.getProjects();
            const materiales = await this.dataService.getMaterials();
            const proyectoField = schema.fields.find(f => f.name === 'proyecto');
            if (proyectoField) proyectoField.options = proyectos.map(p => ({ value: p.id, label: p.nombre }));
            const materialField = schema.fields.find(f => f.name === 'material');
            if (materialField) materialField.options = materiales.map(m => ({ value: m.id, label: m.nombre }));
            this.formSchema = schema;
        }
        super.showForm();
    }
}