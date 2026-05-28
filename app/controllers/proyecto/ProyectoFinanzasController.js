import { BaseSectionController } from '../BaseSectionController.js';
import { ProyectoCardSectionView } from '../../views/proyecto/ProyectoCardSectionView.js';
import { PresupuestoDetailView } from '../../views/presupuesto/PresupuestoDetailView.js';
import { FacturaDetailView } from '../../views/factura/FacturaDetailView.js';
import { GastoDetailView } from '../../views/gasto/GastoDetailView.js';
import presupuestoSchema from '../../forms/schemas/presupuesto.json' with { type: 'json' };
import facturaSchema from '../../forms/schemas/factura.json' with { type: 'json' };
import gastoSchema from '../../forms/schemas/gasto.json' with { type: 'json' };

export class ProyectoFinanzasController extends BaseSectionController {
    constructor(container, projectId, subTab = 'presupuestos') {
        super(container, projectId);
        this.subTab = subTab;
    }

    async renderContent() {
        let items, entityType, titleField, fields, statusBadge, emptyMessage;
        switch (this.subTab) {
            case 'presupuestos':
                items = await this.dataService.getPresupuestos()
                    .then(data => data.filter(p => p.proyecto === this.projectId));
                entityType = 'presupuesto';
                titleField = 'concepto';
                fields = [{ key: 'importe', label: 'Importe' }, { key: 'fecha', label: 'Fecha' }];
                statusBadge = () => '';
                emptyMessage = 'No hay presupuestos';
                break;
            case 'facturas':
                items = await this.dataService.getFacturas()
                    .then(data => data.filter(f => f.proyecto === this.projectId));
                entityType = 'factura';
                titleField = 'proveedor';
                fields = [{ key: 'importe', label: 'Importe' }, { key: 'fecha_emision', label: 'Fecha' }];
                statusBadge = (f) => `<span class="inline-block mt-2 text-xs ${f.pagada ? 'text-emerald-600' : 'text-red-600'}">${f.pagada ? 'Pagada' : 'Pendiente'}</span>`;
                emptyMessage = 'No hay facturas';
                break;
            case 'gastos':
                items = await this.dataService.getGastos()
                    .then(data => data.filter(g => g.proyecto === this.projectId));
                entityType = 'gasto';
                titleField = 'categoria';
                fields = [{ key: 'importe', label: 'Importe' }, { key: 'fecha', label: 'Fecha' }];
                statusBadge = () => '';
                emptyMessage = 'No hay gastos';
                break;
            default:
                items = [];
                entityType = '';
                titleField = '';
                fields = [];
                statusBadge = () => '';
                emptyMessage = '';
        }

        const view = new ProyectoCardSectionView(items, {
            entityType,
            titleField,
            fields,
            statusBadge,
            emptyMessage
        });
        this.targetContainer.innerHTML = view.render();
    }

    attachEvents() {
        const typeMap = { presupuestos: 'presupuesto', facturas: 'factura', gastos: 'gasto' };
        const detailViewMap = { presupuestos: PresupuestoDetailView, facturas: FacturaDetailView, gastos: GastoDetailView };
        const entityNameMap = { presupuestos: 'Presupuesto', facturas: 'Factura', gastos: 'Gasto' };

        document.querySelectorAll(`[data-action="view-details"][data-type="${typeMap[this.subTab]}"]`).forEach(el => {
            el.addEventListener('click', () => {
                const id = el.dataset.id;
                let promise;
                switch (this.subTab) {
                    case 'presupuestos': promise = this.dataService.getPresupuestos(); break;
                    case 'facturas': promise = this.dataService.getFacturas(); break;
                    case 'gastos': promise = this.dataService.getGastos(); break;
                }
                promise.then(data => {
                    const item = data.find(i => i.id === id);
                    if (item) this.showDetail(item, detailViewMap[this.subTab], entityNameMap[this.subTab]);
                });
            });
        });
    }

    showAddForm() {
        let schema;
        let addCallback;
        switch (this.subTab) {
            case 'presupuestos':
                schema = JSON.parse(JSON.stringify(presupuestoSchema));
                addCallback = (data) => {
                    data.importe = Math.round(parseFloat(data.importe) * 100);
                    data.proyecto = this.projectId;
                    this.dataService.addPresupuesto(data);
                };
                break;
            case 'facturas':
                schema = JSON.parse(JSON.stringify(facturaSchema));
                addCallback = (data) => {
                    data.importe = Math.round(parseFloat(data.importe) * 100);
                    data.pagada = data.pagada === 'true';
                    data.proyecto = this.projectId;
                    this.dataService.addFactura(data);
                };
                break;
            case 'gastos':
                schema = JSON.parse(JSON.stringify(gastoSchema));
                addCallback = (data) => {
                    data.importe = Math.round(parseFloat(data.importe) * 100);
                    data.proyecto = this.projectId;
                    this.dataService.addGasto(data);
                };
                break;
        }
        if (schema && addCallback) {
            const entityName = this.subTab.charAt(0).toUpperCase() + this.subTab.slice(1, -1);
            this.showForm(schema, entityName, addCallback);
        }
    }

    deleteItem(id) {
        switch (this.subTab) {
            case 'presupuestos': this.dataService.deletePresupuesto(id); break;
            case 'facturas': this.dataService.deleteFactura(id); break;
            case 'gastos': this.dataService.deleteGasto(id); break;
        }
    }
}