import { BaseController } from './BaseController.js';
import { ModalView } from '../views/components/ModalView.js';
import { FormBuilder } from '../views/components/FormBuilder.js';
import { sanitizeObject } from '../utils/sanitize.js';

export class BaseSectionController extends BaseController {
    constructor(container, projectId) {
        super(container);
        this.projectId = projectId;
        this.targetContainer = null;
    }

    async init(targetContainer) {
        this.targetContainer = targetContainer;
        await this.renderContent();
        this.attachEvents();
    }

    async renderContent() {
        throw new Error('renderContent() debe ser implementado');
    }

    attachEvents() {}

    refreshView() {
        if (this.targetContainer) {
            this.init(this.targetContainer);
        } else {
            const container = document.getElementById('proyecto-tab-content');
            if (container) this.init(container);
        }
    }

    showDetail(item, detailViewClass, entityName, readonly = true) {
        const detailView = new detailViewClass(item);
        const modal = new ModalView();
        const options = {
            title: `Detalles de ${entityName}`,
            body: detailView.render(),
            readonly: readonly,
        };
        if (!readonly) {
            options.onDelete = () => {
                if (this.deleteItem) {
                    this.deleteItem(item.id);
                    modal.close();
                    this.eventBus.publish('toast', { message: `${entityName} eliminado`, type: 'success' });
                    this.refreshView();
                }
            };
            options.onSave = () => {
                modal.close();
                this.eventBus.publish('toast', { message: 'Cambios guardados', type: 'success' });
            };
        }
        modal.show(options);
    }

    showForm(schema, entityName, addItemCallback) {
        const formBuilder = new FormBuilder(schema);
        const modal = new ModalView();
        modal.show({
            title: schema.title,
            body: formBuilder.render(),
            onSave: () => {
                const modalEl = document.getElementById('modal-container');
                const inputs = modalEl.querySelectorAll('input, select, textarea');
                const data = {};
                inputs.forEach(input => { if (input.name) data[input.name] = input.value; });
                if (!data.proyecto_id && !data.proyecto) data.proyecto_id = this.projectId;
                const sanitizedData = sanitizeObject(data);
                if (addItemCallback) addItemCallback(sanitizedData);
                modal.close();
                this.eventBus.publish('toast', { message: `${entityName} creado exitosamente`, type: 'success' });
                this.refreshView();
            }
        });
        setTimeout(() => {
            const selectProyecto = document.querySelector('select[name="proyecto"]');
            if (selectProyecto) selectProyecto.value = this.projectId;
        }, 50);
    }
}