import { BaseListController } from './BaseListController.js';
import trabajadorListConfig from '../config/lists/trabajador.json' with { type: 'json' };
import trabajadorDetailConfig from '../config/detail/trabajador.json' with { type: 'json' };
import trabajadorSchema from '../forms/schemas/trabajador.json' with { type: 'json' };

export class TrabajadorController extends BaseListController {
    constructor(container) {
        super(container);
        this.entityName = 'Trabajador';
        this.listConfig = JSON.parse(JSON.stringify(trabajadorListConfig));
        const costeCol = this.listConfig.columns.find(c => c.key === 'coste_diario');
        if (costeCol) costeCol.formatter = (v) => (v / 100).toFixed(0) + ' €';
        const activoCol = this.listConfig.columns.find(c => c.key === 'activo');
        if (activoCol) activoCol.formatter = (v) => v
            ? '<span class="px-3 py-1.5 rounded-full text-sm font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300">Sí</span>'
            : '<span class="px-3 py-1.5 rounded-full text-sm font-semibold bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300">No</span>';
        this.formSchema = trabajadorSchema;
        this.detailConfig = JSON.parse(JSON.stringify(trabajadorDetailConfig));
        this.detailConfig.formatters = {
            'coste_diario': (v) => (v / 100).toFixed(0) + ' €',
            'activo': (v) => v ? 'Sí' : 'No'
        };
    }

    async getData() { return this.dataService.getTrabajadores(); }
    async deleteItem(id) { await this.dataService.deleteTrabajador(id); }
    async addItem(data) {
        data.activo = data.activo === 'true';
        data.coste_diario = Math.round(parseFloat(data.coste_diario) * 100);
        await this.dataService.addTrabajador(data);
    }
    async updateItem(id, data) {
        if (data.activo !== undefined) data.activo = data.activo === true || data.activo === 'true';
        if (data.coste_diario) data.coste_diario = Math.round(parseFloat(data.coste_diario) * 100);
        await this.dataService.updateTrabajador(id, data);
    }
}