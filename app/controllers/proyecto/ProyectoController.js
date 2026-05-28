import { BaseListController } from '../BaseListController.js';
import { ProyectoListView } from '../../views/proyecto/ProyectoListView.js';
import { ProyectoDetailView } from '../../views/proyecto/ProyectoDetailView.js';
import proyectoSchema from '../../forms/schemas/proyecto.json' with { type: 'json' };

export class ProyectoController extends BaseListController {
    constructor(container) {
        super(container);
        this.entityName = 'Proyecto';
        this.viewClass = ProyectoListView;
        this.detailViewClass = ProyectoDetailView;
        this.listConfig = {
            columns: [],
            title: 'Proyectos de Obra',
            subtitle: 'Gestión integral y progreso de construcciones',
        };
        this.formSchema = proyectoSchema;
    }

    async getData() {
        const projects = await this.dataService.getProjects();
        return [...projects].sort((a, b) => new Date(b.fecha_inicio) - new Date(a.fecha_inicio));
    }

    async deleteItem(id) { await this.dataService.deleteProject(id); }
    async addItem(data) {
        data.presupuesto = Math.round(parseFloat(data.presupuesto) * 100);
        data.coste = 0;
        await this.dataService.addProject(data);
    }

    async renderList() {
        const activeEl = document.activeElement;
        const searchVal = activeEl?.dataset.action === 'search' ? activeEl.value : '';

        const projects = await this.getFilteredData();
        const view = new ProyectoListView(projects, this.sortConfig, this.searchTerm);
        const html = view.render();
        const container = document.getElementById('view-container');
        if (container) container.innerHTML = html;

        if (searchVal) {
            const input = document.querySelector('[data-action="search"]');
            if (input) {
                input.focus();
                input.value = searchVal;
                input.setSelectionRange(searchVal.length, searchVal.length);
            }
        }
        this.attachTableEvents();
    }

    attachTableEvents() {
        document.querySelectorAll(`[data-action="view-details"][data-type="${this.entityName}"]`).forEach(row => {
            row.addEventListener('click', () => {
                const id = row.dataset.id;
                window.location.hash = `#/proyectos/${id}`;
            });
        });

        const searchInput = document.querySelector('[data-action="search"]');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.searchTerm = e.target.value;
                this.renderList();
            });
        }

        const newBtn = document.querySelector('[data-action="open-form"]');
        if (newBtn) newBtn.addEventListener('click', () => this.showForm());
    }
}