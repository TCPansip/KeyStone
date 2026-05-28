import { BaseController } from './BaseController.js';
import { ModalView } from '../views/components/ModalView.js';
import { FormBuilder } from '../views/components/FormBuilder.js';
import { GenericListView } from '../views/components/GenericListView.js';
import { GenericDetailView } from '../views/components/GenericDetailView.js';
import { sanitizeObject } from '../utils/sanitize.js';

export class BaseListController extends BaseController {
    async init() {
        this.sortConfig = { key: null, direction: 'asc' };
        this.searchTerm = '';
        this.loadingService = this.container.get('loadingService');
        await this.renderList();
    }

    // Método para enriquecer datos (sobrescribir en subclases)
    async enrichData(data) {
        return data;
    }

    async getFilteredData() {
        let data = await this.getData();
        data = await this.enrichData(data);
        if (this.searchTerm) {
            const term = this.searchTerm.toLowerCase();
            data = data.filter(item =>
                Object.values(item).some(val => String(val).toLowerCase().includes(term))
            );
        }
        if (this.sortConfig.key) {
            const key = this.sortConfig.key;
            data = [...data].sort((a, b) => {
                if (a[key] < b[key]) return this.sortConfig.direction === 'asc' ? -1 : 1;
                if (a[key] > b[key]) return this.sortConfig.direction === 'asc' ? 1 : -1;
                return 0;
            });
        }
        return data;
    }

    async renderList() {
        try {
            const activeEl = document.activeElement;
            const searchVal = activeEl?.dataset.action === 'search' ? activeEl.value : '';

            const config = {
                ...this.listConfig,
                entityName: this.entityName,
                sortConfig: this.sortConfig,
                searchTerm: this.searchTerm,
                showAddButton: true,
                addButtonAction: 'open-form',
            };
            const data = await this.getFilteredData();
            const view = new GenericListView(data, this.listConfig.columns, config);
            const container = document.getElementById('view-container');
            if (container) container.innerHTML = view.render();

            if (searchVal) {
                const input = document.querySelector('[data-action="search"]');
                if (input) {
                    input.focus();
                    input.value = searchVal;
                    input.setSelectionRange(searchVal.length, searchVal.length);
                }
            }
            this.attachTableEvents();
            this.attachActionButtons();
            this.attachSearchEvent();
        } catch (error) {
            this.eventBus.publish('toast', { message: 'Error al cargar datos', type: 'error' });
            console.error(error);
        }
    }

    attachSearchEvent() {
        const searchInput = document.querySelector('[data-action="search"]');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.searchTerm = e.target.value;
                this.renderList();
            });
        }
    }

    attachTableEvents() {
        document.querySelectorAll('[data-action="sort-table"]').forEach(btn => {
            btn.addEventListener('click', () => {
                const key = btn.dataset.key;
                if (this.sortConfig.key === key) {
                    this.sortConfig.direction = this.sortConfig.direction === 'asc' ? 'desc' : 'asc';
                } else {
                    this.sortConfig.key = key;
                    this.sortConfig.direction = 'asc';
                }
                this.renderList();
            });
        });

        document.querySelectorAll(`[data-action="view-details"][data-type="${this.entityName}"]`).forEach(row => {
            row.addEventListener('click', async () => {
                const id = row.dataset.id;
                const data = await this.getData();
                const item = data.find(i => i.id === id);
                if (item) this.showDetail(item);
            });
        });
    }

    attachActionButtons() {
        const newBtn = document.querySelector('[data-action="open-form"]');
        if (newBtn) newBtn.addEventListener('click', () => this.showForm());
    }

    async showDetail(item) {
        try {
            const detailConfig = this.detailConfig || {};
            let schemaFields = this.formSchema?.fields || [];
            if (this.prepareDetailSchema) {
                schemaFields = await this.prepareDetailSchema(item);
            }
            const view = new GenericDetailView(item, {
                fields: detailConfig.fields || Object.keys(item),
                labels: detailConfig.labels || {},
                formatters: detailConfig.formatters || {},
                editable: true,
                schemaFields: schemaFields,
            });
            const modal = new ModalView();
            modal.show({
                title: `Detalles de ${this.entityName}`,
                body: view.render(),
                onDelete: async () => {
                    try {
                        await this.loadingService.wrap(this.deleteItem(item.id));
                        modal.close();
                        this.eventBus.publish('toast', { message: `${this.entityName} eliminado`, type: 'success' });
                        await this.renderList();
                    } catch (e) {
                        this.eventBus.publish('toast', { message: `Error al eliminar ${this.entityName}`, type: 'error' });
                    }
                },
                onSave: async () => {
                    try {
                        const modalEl = document.getElementById('modal-container');
                        const inputs = modalEl.querySelectorAll('input, select, textarea');
                        const updatedData = {};
                        const data = await this.getData();
                        const original = data.find(i => i.id === item.id);
                        inputs.forEach(input => {
                            if (input.name && input.name !== 'id') {
                                let value = input.value;
                                if (original) {
                                    if (typeof original[input.name] === 'boolean') {
                                        value = value === 'true';
                                    } else if (Array.isArray(original[input.name])) {
                                        value = value.split(',').map(s => s.trim());
                                    } else if (typeof original[input.name] === 'number') {
                                        value = Number(value);
                                    }
                                }
                                updatedData[input.name] = value;
                            }
                        });
                        const sanitizedData = sanitizeObject(updatedData);
                        if (this.updateItem) {
                            await this.loadingService.wrap(this.updateItem(item.id, sanitizedData));
                        }
                        modal.close();
                        this.eventBus.publish('toast', { message: `${this.entityName} actualizado`, type: 'success' });
                        await this.renderList();
                    } catch (e) {
                        this.eventBus.publish('toast', { message: `Error al actualizar ${this.entityName}`, type: 'error' });
                    }
                }
            });

            if (this.afterShowDetail) {
                await this.afterShowDetail(item);
            }
        } catch (e) {
            this.eventBus.publish('toast', { message: `Error al mostrar detalle de ${this.entityName}`, type: 'error' });
        }
    }

    async showForm() {
        try {
            const formBuilder = new FormBuilder(this.formSchema);
            const modal = new ModalView();
            modal.show({
                title: this.formSchema.title,
                body: formBuilder.render(),
                onSave: async () => {
                    try {
                        const inputs = document.querySelectorAll('#modal-container input, #modal-container select, #modal-container textarea');
                        const data = {};
                        inputs.forEach(input => { if (input.name) data[input.name] = input.value; });
                        const sanitizedData = sanitizeObject(data);
                        await this.loadingService.wrap(this.addItem(sanitizedData));
                        modal.close();
                        this.eventBus.publish('toast', { message: `${this.entityName} creado exitosamente`, type: 'success' });
                        await this.renderList();
                    } catch (e) {
                        this.eventBus.publish('toast', { message: `Error al crear ${this.entityName}`, type: 'error' });
                    }
                }
            });

            if (this.attachDependentSelects) {
                setTimeout(() => this.attachDependentSelects(), 50);
            }
        } catch (e) {
            this.eventBus.publish('toast', { message: `Error al abrir formulario de ${this.entityName}`, type: 'error' });
        }
    }
}