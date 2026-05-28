import { BaseListController } from './BaseListController.js';
import { DependentSelectManager } from '../utils/DependentSelectManager.js';
import gastoListConfig from '../config/lists/gasto.json' with { type: 'json' };
import gastoDetailConfig from '../config/detail/gasto.json' with { type: 'json' };
import gastoSchema from '../forms/schemas/gasto.json' with { type: 'json' };

export class GastoController extends BaseListController {
    constructor(container) {
        super(container);
        this.entityName = 'Gasto';
        this.listConfig = JSON.parse(JSON.stringify(gastoListConfig));
        const importeCol = this.listConfig.columns.find(c => c.key === 'importe');
        if (importeCol) importeCol.formatter = (v) => (v / 100).toFixed(0) + ' €';
        this.detailConfig = JSON.parse(JSON.stringify(gastoDetailConfig));
        this.detailConfig.formatters = { 'importe': (v) => (v / 100).toFixed(0) + ' €' };
        this.formSchema = null;
    }

    async getData() { return this.dataService.getGastos(); }

    async enrichData(data) {
        const proyectos = await this.dataService.getProjects();
        return data.map(g => ({
            ...g,
            proyecto_nombre: proyectos.find(p => p.id === g.proyecto)?.nombre || g.proyecto
        }));
    }

    async deleteItem(id) { await this.dataService.deleteGasto(id); }
    async addItem(data) {
        data.importe = Math.round(parseFloat(data.importe) * 100);
        await this.dataService.addGasto(data);
    }
    async updateItem(id, data) {
        if (data.importe) data.importe = Math.round(parseFloat(data.importe) * 100);
        await this.dataService.updateGasto(id, data);
    }

    async showForm() {
        if (!this.formSchema) {
            const schema = JSON.parse(JSON.stringify(gastoSchema));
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
        const schemaFields = JSON.parse(JSON.stringify(gastoSchema)).fields;
        const [projects, requisiciones] = await Promise.all([
            this.dataService.getProjects(),
            this.dataService.getRequisiciones()
        ]);
        const proyectoField = schemaFields.find(f => f.name === 'proyecto');
        if (proyectoField) {
            proyectoField.options = projects.filter(p => p.estado === 'activo').map(p => ({ value: p.id, label: p.nombre }));
        }
        const requisicionField = schemaFields.find(f => f.name === 'requisicion_id');
        if (requisicionField) {
            requisicionField.options = requisiciones.filter(r => r.proyecto === item.proyecto).map(r => ({ value: r.id, label: `${r.id} (${r.material})` }));
        }
        return schemaFields;
    }

    async afterShowDetail(item) {
        this.setupDependentSelects();
    }

    setupDependentSelects() {
        new DependentSelectManager({
            parentSelector: 'select[name="proyecto"]',
            childSelector: 'select[name="requisicion_id"]',
            fetchOptions: async (proyectoId) => {
                const requisiciones = await this.dataService.getRequisiciones();
                return requisiciones.filter(r => r.proyecto === proyectoId).map(r => ({ value: r.id, label: `${r.id} (${r.material})` }));
            },
            initialParentValue: null,
            initialChildValue: null
        });
    }
}