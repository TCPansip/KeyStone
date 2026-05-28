import { BaseListController } from './BaseListController.js';
import materialObraListConfig from '../config/lists/materialObra.json' with { type: 'json' };
import materialObraDetailConfig from '../config/detail/materialObra.json' with { type: 'json' };
import materialObraSchema from '../forms/schemas/materialObra.json' with { type: 'json' };

export class MaterialObraController extends BaseListController {
    constructor(container) {
        super(container);
        this.entityName = 'Material en Obra';
        this.listConfig = JSON.parse(JSON.stringify(materialObraListConfig));
        this.detailConfig = JSON.parse(JSON.stringify(materialObraDetailConfig));
        this.formSchema = null;
    }

    async getData() { return await this.dataService.getMaterialObra(); }
    async deleteItem(id) { await this.dataService.deleteMaterialObra(id); }
    async addItem(data) {
        data.cantidad = parseInt(data.cantidad) || 0;
        await this.dataService.addMaterialObra(data);
    }
    async updateItem(id, data) {
        if (data.cantidad) data.cantidad = parseInt(data.cantidad);
        await this.dataService.updateMaterialObra(id, data);
    }

    async showForm() {
        if (!this.formSchema) {
            const schema = JSON.parse(JSON.stringify(materialObraSchema));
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