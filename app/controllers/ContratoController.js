import { BaseListController } from './BaseListController.js';
import contratoListConfig from '../config/lists/contrato.json' with { type: 'json' };
import contratoDetailConfig from '../config/detail/contrato.json' with { type: 'json' };
import contratoSchema from '../forms/schemas/contrato.json' with { type: 'json' };

export class ContratoController extends BaseListController {
    constructor(container) {
        super(container);
        this.entityName = 'Contrato';
        this.listConfig = JSON.parse(JSON.stringify(contratoListConfig));
        this.detailConfig = contratoDetailConfig;
        this.formSchema = null; // se llena en showForm
    }

    async getData() { return this.dataService.getDocumentos().then(docs => docs.filter(d => d.tipo === 'contrato')); }
    async deleteItem(id) { await this.dataService.deleteDocumento(id); }
    async addItem(data) {
        data.tipo = 'contrato';
        data.fecha = new Date().toISOString().slice(0,10);
        await this.dataService.addDocumento(data);
    }
    async updateItem(id, data) { await this.dataService.updateDocumento(id, data); }

    async showForm() {
        if (!this.formSchema) {
            const schema = JSON.parse(JSON.stringify(contratoSchema));
            const proyectos = await this.dataService.getProjects();
            schema.fields.find(f => f.name === 'proyecto_id').options = proyectos.map(p => ({ value: p.id, label: p.nombre }));
            this.formSchema = schema;
        }
        super.showForm();
    }
}