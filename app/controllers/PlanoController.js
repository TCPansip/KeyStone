import { BaseListController } from './BaseListController.js';
import planoListConfig from '../config/lists/plano.json' with { type: 'json' };
import planoDetailConfig from '../config/detail/plano.json' with { type: 'json' };
import planoSchema from '../forms/schemas/plano.json' with { type: 'json' };

export class PlanoController extends BaseListController {
    constructor(container) {
        super(container);
        this.entityName = 'Plano';
        this.listConfig = JSON.parse(JSON.stringify(planoListConfig));
        this.detailConfig = planoDetailConfig;
        this.formSchema = null;
    }

    async getData() { return this.dataService.getDocumentos().then(docs => docs.filter(d => d.tipo === 'plano')); }
    async deleteItem(id) { await this.dataService.deleteDocumento(id); }
    async addItem(data) {
        data.tipo = 'plano';
        data.fecha = new Date().toISOString().slice(0,10);
        await this.dataService.addDocumento(data);
    }
    async updateItem(id, data) { await this.dataService.updateDocumento(id, data); }

    async showForm() {
        if (!this.formSchema) {
            const schema = JSON.parse(JSON.stringify(planoSchema));
            const proyectos = await this.dataService.getProjects();
            schema.fields.find(f => f.name === 'proyecto_id').options = proyectos.map(p => ({ value: p.id, label: p.nombre }));
            this.formSchema = schema;
        }
        super.showForm();
    }
}