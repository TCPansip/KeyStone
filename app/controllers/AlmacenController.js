import { BaseListController } from './BaseListController.js';
import almacenListConfig from '../config/lists/almacen.json' with { type: 'json' };
import almacenDetailConfig from '../config/detail/almacen.json' with { type: 'json' };
import materialSchema from '../forms/schemas/material.json' with { type: 'json' };

export class AlmacenController extends BaseListController {
    constructor(container) {
        super(container);
        this.entityName = 'Material';
        this.listConfig = JSON.parse(JSON.stringify(almacenListConfig));
        const costeCol = this.listConfig.columns.find(c => c.key === 'coste');
        if (costeCol) costeCol.formatter = (v) => (v / 100).toFixed(0) + ' €';
        this.formSchema = materialSchema;
        this.detailConfig = JSON.parse(JSON.stringify(almacenDetailConfig));
        this.detailConfig.formatters = { 'coste': (v) => (v / 100).toFixed(0) + ' €' };
    }

    async getData() { return this.dataService.getMaterials(); }
    async deleteItem(id) { await this.dataService.deleteMaterial(id); }
    async addItem(data) {
        data.stock = parseInt(data.stock) || 0;
        data.coste = Math.round(parseFloat(data.coste) * 100);
        await this.dataService.addMaterial(data);
    }
    async updateItem(id, data) {
        if (data.coste) data.coste = Math.round(parseFloat(data.coste) * 100);
        if (data.stock) data.stock = parseInt(data.stock);
        await this.dataService.updateMaterial(id, data);
    }
}