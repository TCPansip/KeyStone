import { BaseSectionController } from '../BaseSectionController.js';
import { ProyectoCardSectionView } from '../../views/proyecto/ProyectoCardSectionView.js';
import { RequisicionDetailView } from '../../views/requisicion/RequisicionDetailView.js';
import requisicionSchema from '../../forms/schemas/requisicion.json' with { type: 'json' };

export class ProyectoRequisicionController extends BaseSectionController {
    async renderContent() {
        const requisiciones = await this.dataService.getRequisiciones()
            .then(data => data.filter(r => r.proyecto === this.projectId));
        const view = new ProyectoCardSectionView(requisiciones, {
            entityType: 'requisicion',
            titleField: 'id',
            fields: [
                { key: 'material', label: 'Material' },
                { key: 'cantidad', label: 'Cantidad' }
            ],
            statusBadge: (r) => `
                <span class="inline-block mt-2 text-xs px-2 py-1 rounded-full ${
                    r.estado === 'aprobada' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300' : 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300'
                }">${r.estado}</span>`,
            emptyMessage: 'No hay requisiciones'
        });
        this.targetContainer.innerHTML = view.render();
    }

    attachEvents() {
        document.querySelectorAll('[data-action="view-details"][data-type="requisicion"]').forEach(el => {
            el.addEventListener('click', () => {
                const id = el.dataset.id;
                this.dataService.getRequisiciones().then(data => {
                    const req = data.find(r => r.id === id);
                    if (req) this.showDetail(req, RequisicionDetailView, 'Requisición');
                });
            });
        });
    }

    showAddForm() {
        const schema = JSON.parse(JSON.stringify(requisicionSchema));
        schema.fields = schema.fields.filter(f => f.name !== 'proyecto');
        this.dataService.getMaterials().then(materials => {
            schema.fields.find(f => f.name === 'material').options = materials.map(m => ({ value: m.id, label: m.nombre }));
            this.showForm(schema, 'Requisición', (data) => {
                data.proyecto = this.projectId;
                data.cantidad = parseInt(data.cantidad) || 0;
                this.dataService.addRequisicion(data);
            });
        });
    }

    deleteItem(id) { this.dataService.deleteRequisicion(id); }
}