import { BaseListController } from './BaseListController.js';
import ejecucionListConfig from '../config/lists/ejecucion.json' with { type: 'json' };
import ejecucionDetailConfig from '../config/detail/ejecucion.json' with { type: 'json' };
import tareaSchema from '../forms/schemas/tarea.json' with { type: 'json' };

export class EjecucionController extends BaseListController {
    constructor(container) {
        super(container);
        this.entityName = 'Tarea Ejecución';
        this.listConfig = JSON.parse(JSON.stringify(ejecucionListConfig));
        const estadoCol = this.listConfig.columns.find(c => c.key === 'estado');
        if (estadoCol) estadoCol.formatter = (v) => `<span class="px-3 py-1.5 rounded-full text-sm font-semibold ${
            v === 'completada' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300' :
            v === 'en_progreso' ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300' :
            'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
        }">${v}</span>`;
        this.detailConfig = ejecucionDetailConfig;
        this.formSchema = null;
    }

    async getData() {
        const tareas = await this.dataService.getTareas();
        return tareas.filter(t => t.tipo === 'ejecucion');
    }

    async deleteItem(id) { await this.dataService.deleteTarea(id); }
    async addItem(data) {
        data.tipo = 'ejecucion';
        data.fase = 'ejecucion';
        if (typeof data.dependencias === 'string') data.dependencias = data.dependencias.split(',').map(s => s.trim()).filter(Boolean);
        await this.dataService.addTarea(data);
    }
    async updateItem(id, data) {
        if (typeof data.dependencias === 'string') data.dependencias = data.dependencias.split(',').map(s => s.trim()).filter(Boolean);
        await this.dataService.updateTarea(id, data);
    }

    async showForm() {
        if (!this.formSchema) {
            const schema = JSON.parse(JSON.stringify(tareaSchema));
            const tipoField = schema.fields.find(f => f.name === 'tipo');
            if (tipoField) tipoField.options = [{ value: 'ejecucion', label: 'Ejecución' }];
            const respField = schema.fields.find(f => f.name === 'responsable');
            if (respField) {
                const trabajadores = await this.dataService.getTrabajadores();
                respField.options = trabajadores.map(t => ({ value: t.id, label: t.nombre }));
            }
            this.formSchema = schema;
        }
        super.showForm();
    }
}