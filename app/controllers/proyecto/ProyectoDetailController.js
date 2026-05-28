import { BaseController } from '../BaseController.js';
import { ProyectoDetailLayoutView } from '../../views/proyecto/ProyectoDetailLayoutView.js';
import { ProyectoPlanificacionController } from './ProyectoPlanificacionController.js';
import { ProyectoEjecucionController } from './ProyectoEjecucionController.js';
import { ProyectoRequisicionController } from './ProyectoRequisicionController.js';
import { ProyectoFinanzasController } from './ProyectoFinanzasController.js';
import { ProyectoDocumentacionController } from './ProyectoDocumentacionController.js';

export class ProyectoDetailController extends BaseController {
    constructor(container, params) {
        super(container);
        this.projectId = params.id;
        this.project = null;
        this.activeTabs = {
            financiera: 'presupuestos',
            operativa: 'planificacion',
            logistica: 'requisiciones',
            documental: 'contratos'
        };
        this.controllers = {};
    }

    async init() {
        const projects = await this.dataService.getProjects();
        this.project = projects.find(p => p.id === this.projectId);
        if (!this.project) {
            window.location.hash = '#/proyectos';
            return;
        }
        this.container.get('appState').setCurrentPage(this.project.nombre, false);
        this.renderLayout();
        this.renderAllCardContents();
        this.attachTabEvents();
    }

    // ... el resto de métodos permanece igual, no necesitan cambios
    renderLayout() {
        const layout = new ProyectoDetailLayoutView(this.project, this.activeTabs);
        const container = document.getElementById('view-container');
        if (container) container.innerHTML = layout.render();
    }

    renderAllCardContents() {
        this.renderCardContent('financiera');
        this.renderCardContent('operativa');
        this.renderCardContent('logistica');
        this.renderCardContent('documental');
    }

    renderCardContent(card) {
        const contentEl = document.getElementById(`card-${card}-content`);
        if (!contentEl) return;
        if (this.controllers[card]?.cleanup) this.controllers[card].cleanup();

        const activeTab = this.activeTabs[card];
        let subController = null;

        switch (card) {
            case 'operativa':
                if (activeTab === 'planificacion')
                    subController = new ProyectoPlanificacionController(this.container, this.projectId);
                else if (activeTab === 'ejecucion')
                    subController = new ProyectoEjecucionController(this.container, this.projectId);
                break;
            case 'financiera':
                subController = new ProyectoFinanzasController(this.container, this.projectId, activeTab);
                break;
            case 'logistica':
                subController = new ProyectoRequisicionController(this.container, this.projectId);
                break;
            case 'documental':
                subController = new ProyectoDocumentacionController(this.container, this.projectId, activeTab);
                break;
        }

        if (subController) {
            this.controllers[card] = subController;
            subController.init(contentEl);
        }
    }

    attachTabEvents() {
        document.querySelectorAll('.proyecto-card-tab').forEach(tabBtn => {
            tabBtn.addEventListener('click', (e) => {
                const card = e.currentTarget.dataset.card;
                const tab = e.currentTarget.dataset.tab;
                if (this.activeTabs[card] === tab) return;

                const parent = e.currentTarget.parentElement;
                parent.querySelectorAll('.proyecto-card-tab').forEach(t => {
                    t.classList.remove('border-primary-600', 'text-primary-600', 'dark:text-primary-400', 'bg-primary-50/50', 'dark:bg-primary-900/20');
                    t.classList.add('border-transparent', 'text-base-500', 'dark:text-base-400');
                });
                e.currentTarget.classList.add('border-primary-600', 'text-primary-600', 'dark:text-primary-400', 'bg-primary-50/50', 'dark:bg-primary-900/20');
                e.currentTarget.classList.remove('border-transparent', 'text-base-500', 'dark:text-base-400');

                this.activeTabs[card] = tab;
                this.renderCardContent(card);
            });
        });
    }

    capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    cleanup() {
        Object.values(this.controllers).forEach(ctrl => ctrl?.cleanup?.());
    }
}