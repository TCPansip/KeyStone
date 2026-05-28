import { BaseListController } from './BaseListController.js';
import galeriaListConfig from '../config/lists/galeria.json' with { type: 'json' };
import galeriaDetailConfig from '../config/detail/galeria.json' with { type: 'json' };
import galeriaSchema from '../forms/schemas/galeria.json' with { type: 'json' };

export class GaleriaController extends BaseListController {
    constructor(container) {
        super(container);
        this.entityName = 'Galería';
        this.listConfig = JSON.parse(JSON.stringify(galeriaListConfig));
        this.detailConfig = galeriaDetailConfig;
        this.formSchema = null;
    }

    async getData() { return this.dataService.getDocumentos().then(docs => docs.filter(d => d.tipo === 'galeria')); }
    async deleteItem(id) { await this.dataService.deleteDocumento(id); }
    async addItem(data) {
        data.tipo = 'galeria';
        data.fecha = new Date().toISOString().slice(0,10);
        await this.dataService.addDocumento(data);
    }
    async updateItem(id, data) { await this.dataService.updateDocumento(id, data); }

    async showForm() {
        if (!this.formSchema) {
            const schema = JSON.parse(JSON.stringify(galeriaSchema));
            const proyectos = await this.dataService.getProjects();
            schema.fields.find(f => f.name === 'proyecto_id').options = proyectos.map(p => ({ value: p.id, label: p.nombre }));
            this.formSchema = schema;
        }
        super.showForm();
    }
}