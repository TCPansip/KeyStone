import { BaseListController } from './BaseListController.js';
import clienteListConfig from '../config/lists/cliente.json' with { type: 'json' };
import clienteDetailConfig from '../config/detail/cliente.json' with { type: 'json' };
import clienteSchema from '../forms/schemas/cliente.json' with { type: 'json' };

export class ClienteController extends BaseListController {
    constructor(container) {
        super(container);
        this.entityName = 'Cliente';
        this.listConfig = JSON.parse(JSON.stringify(clienteListConfig));
        const estadoCol = this.listConfig.columns.find(c => c.key === 'estado_captacion');
        if (estadoCol) estadoCol.formatter = (v) => `<span class="px-3 py-1.5 rounded-lg text-sm font-semibold bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300">${v}</span>`;
        this.formSchema = clienteSchema;
        this.detailConfig = clienteDetailConfig;
    }

    async getData() { return this.dataService.getClients(); }
    async deleteItem(id) { await this.dataService.deleteClient(id); }
    async addItem(data) { await this.dataService.addClient(data); }
    async updateItem(id, data) { await this.dataService.updateClient(id, data); }
}