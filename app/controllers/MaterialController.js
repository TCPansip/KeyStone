import { BaseListController } from './BaseListController.js';
import materialListConfig from '../config/lists/material.json' with { type: 'json' };
import materialDetailConfig from '../config/detail/material.json' with { type: 'json' };
import materialSchema from '../forms/schemas/material.json' with { type: 'json' };

export class MaterialController extends BaseListController {
    constructor(container) {
        super(container);
        this.entityName = 'Material';
        this.listConfig = JSON.parse(JSON.stringify(materialListConfig));
        const costeCol = this.listConfig.columns.find(c => c.key === 'coste');
        if (costeCol) costeCol.formatter = (v) => (v / 100).toFixed(0) + ' €';
        const beneficioCol = this.listConfig.columns.find(c => c.key === 'beneficio');
        if (beneficioCol) beneficioCol.formatter = (v) => (v ?? 0) + '%';
        this.formSchema = materialSchema;
        this.detailConfig = JSON.parse(JSON.stringify(materialDetailConfig));
        this.detailConfig.formatters = {
            'coste': (v) => (v / 100).toFixed(0) + ' €',
            'beneficio': (v) => (v ?? 0) + '%'
        };
    }

    getData() { return this.dataService.getMaterials(); }
    deleteItem(id) { this.dataService.deleteMaterial(id); }
    addItem(data) {
        data.stock = parseInt(data.stock) || 0;
        data.coste = Math.round(parseFloat(data.coste) * 100);
        data.beneficio = parseFloat(data.beneficio) || 0;
        this.dataService.addMaterial(data);
    }
    updateItem(id, data) {
        if (data.coste) data.coste = Math.round(parseFloat(data.coste) * 100);
        if (data.stock) data.stock = parseInt(data.stock);
        if (data.beneficio !== undefined) data.beneficio = parseFloat(data.beneficio);
        this.dataService.updateMaterial(id, data);
    }
}