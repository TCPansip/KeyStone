import { BaseSectionController } from '../BaseSectionController.js';
import { ProyectoCardSectionView } from '../../views/proyecto/ProyectoCardSectionView.js';
import { ModalView } from '../../views/components/ModalView.js';

export class ProyectoDocumentacionController extends BaseSectionController {
    constructor(container, projectId, tipo) {
        super(container, projectId);
        this.tipo = tipo;
    }

    async renderContent() {
        const documentos = await this.dataService.getDocumentosByProject(this.projectId, this.tipo);
        const view = new ProyectoCardSectionView(documentos, {
            entityType: 'documento',
            titleField: 'nombre',
            fields: [{ key: 'fecha', label: 'Fecha' }],
            statusBadge: () => '',
            emptyMessage: 'No hay documentos'
        });
        // En la vista genérica, los clics usan "view-details", pero aquí necesitamos "preview-documento".
        // Reemplazamos la acción en el HTML generado.
        const html = view.render().replace(/data-action="view-details"/g, 'data-action="preview-documento"');
        this.targetContainer.innerHTML = html;
    }

    attachEvents() {
        document.querySelectorAll('[data-action="preview-documento"]').forEach(el => {
            el.addEventListener('click', () => {
                const docId = el.dataset.id;
                this.showPreview(docId);
            });
        });
    }

    showAddForm() {
        this.showUploadDialog();
    }

    showUploadDialog() {
        const modal = new ModalView();
        modal.show({
            title: `Subir archivo a ${this.tipo}`,
            body: `
                <div class="flex flex-col gap-4">
                    <label class="text-sm font-bold">Seleccionar archivo</label>
                    <input type="file" accept=".pdf,.png,.jpg,.jpeg" id="doc-file" class="px-4 py-3 bg-base-100 dark:bg-base-800 border border-base-200 dark:border-base-700 rounded-xl">
                    <input type="text" placeholder="Nombre del documento" id="doc-name" class="px-4 py-3 bg-base-100 dark:bg-base-800 border border-base-200 dark:border-base-700 rounded-xl">
                </div>`,
            onSave: () => {
                const fileInput = document.getElementById('doc-file');
                const nameInput = document.getElementById('doc-name');
                const fileName = nameInput.value || (fileInput.files[0]?.name || 'sin_nombre');
                this.dataService.addDocumento({
                    proyecto_id: this.projectId,
                    tipo: this.tipo,
                    nombre: fileName,
                    fecha: new Date().toISOString().slice(0,10),
                    url: '#'
                });
                modal.close();
                this.eventBus.publish('toast', { message: 'Documento subido', type: 'success' });
                this.refreshView();
            }
        });
    }

    showPreview(docId) {
        this.dataService.getDocumentosByProject(this.projectId, this.tipo).then(docs => {
            const doc = docs.find(d => d.id === docId);
            if (!doc) return;
            const modal = new ModalView();
            modal.show({
                title: doc.nombre,
                body: `<div class="flex flex-col items-center">
                    <p class="mb-4">Vista previa de <strong>${doc.nombre}</strong></p>
                    <div class="w-full h-64 bg-base-100 dark:bg-base-800 rounded-xl flex items-center justify-center">
                        <span class="material-symbols-outlined text-5xl text-base-400">description</span>
                    </div>
                    <p class="text-xs text-base-500 mt-2">${doc.fecha}</p>
                    <p class="text-sm text-base-400 mt-2">(Funcionalidad de vista previa completa próximamente)</p>
                </div>`,
                readonly: true
            });
        });
    }

    deleteItem(id) { this.dataService.deleteDocumento(id); }
}