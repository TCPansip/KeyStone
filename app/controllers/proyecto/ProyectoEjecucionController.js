import { BaseSectionController } from '../BaseSectionController.js';
import { ProyectoCardSectionView } from '../../views/proyecto/ProyectoCardSectionView.js';
import { TareaDetailView } from '../../views/tarea/TareaDetailView.js';
import { ParteTrabajoDetailView } from '../../views/parteTrabajo/ParteTrabajoDetailView.js';
import tareaSchema from '../../forms/schemas/tarea.json' with { type: 'json' };
import parteTrabajoSchema from '../../forms/schemas/parteTrabajo.json' with { type: 'json' };

export class ProyectoEjecucionController extends BaseSectionController {
    async renderContent() {
        const tareas = await this.dataService.getTareasByProject(this.projectId)
            .then(data => data.filter(t => t.fase === 'ejecucion' || t.tipo === 'ejecucion'));
        const partes = await this.dataService.getPartesTrabajo()
            .then(data => data.filter(pt => pt.proyecto === this.projectId || pt.tarea_id?.startsWith('TAR-')));

        const tareasView = new ProyectoCardSectionView(tareas, {
            entityType: 'tarea',
            titleField: 'descripcion',
            fields: [
                { key: 'fecha_inicio', label: 'Inicio' },
                { key: 'fecha_fin', label: 'Fin' }
            ],
            statusBadge: (t) => `
                <span class="inline-block mt-2 text-xs px-2 py-1 rounded-full ${
                    t.estado === 'completada' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300' :
                    t.estado === 'en_progreso' ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300' :
                    'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                }">${t.estado}</span>`,
            emptyMessage: 'No hay tareas de ejecución'
        });

        const partesView = new ProyectoCardSectionView(partes, {
            entityType: 'parte_trabajo',
            titleField: 'descripcion',
            fields: [
                { key: 'fecha_inicio', label: 'Fecha' },
                { key: 'tipo_duracion', label: 'Duración' }
            ],
            statusBadge: () => '',
            emptyMessage: 'No hay partes de trabajo'
        });

        this.targetContainer.innerHTML = `
            <div>
                ${tareasView.render()}
                <div class="mt-6">${partesView.render()}</div>
            </div>`;
    }

    attachEvents() {
        document.querySelectorAll('[data-action="view-details"][data-type="tarea"]').forEach(el => {
            el.addEventListener('click', () => {
                const id = el.dataset.id;
                this.dataService.getTareas().then(data => {
                    const tarea = data.find(t => t.id === id);
                    if (tarea) this.showDetail(tarea, TareaDetailView, 'Tarea');
                });
            });
        });
        document.querySelectorAll('[data-action="view-details"][data-type="parte_trabajo"]').forEach(el => {
            el.addEventListener('click', () => {
                const id = el.dataset.id;
                this.dataService.getPartesTrabajo().then(data => {
                    const parte = data.find(p => p.id === id);
                    if (parte) this.showDetail(parte, ParteTrabajoDetailView, 'Parte de Trabajo');
                });
            });
        });
    }

    showNewTareaForm() {
        const schema = JSON.parse(JSON.stringify(tareaSchema));
        schema.title = 'Nueva Tarea de Ejecución';
        const tipoField = schema.fields.find(f => f.name === 'tipo');
        if (tipoField) {
            tipoField.options = [{ value: 'ejecucion', label: 'Ejecución' }];
            tipoField.value = 'ejecucion';
        }
        this.dataService.getTrabajadores().then(trabajadores => {
            const respField = schema.fields.find(f => f.name === 'responsable');
            if (respField) respField.options = trabajadores.map(t => ({ value: t.id, label: t.nombre }));
            this.showForm(schema, 'Tarea', (data) => {
                data.tipo = 'ejecucion';
                data.fase = 'ejecucion';
                data.proyecto_id = this.projectId;
                if (data.dependencias && typeof data.dependencias === 'string') {
                    data.dependencias = data.dependencias.split(',').map(s => s.trim()).filter(Boolean);
                }
                this.dataService.addTarea(data);
            });
        });
    }

    showNewParteTrabajoForm() {
        const schema = JSON.parse(JSON.stringify(parteTrabajoSchema));
        this.dataService.getTareasByProject(this.projectId).then(tareas => {
            const tareaField = schema.fields.find(f => f.name === 'tarea_id');
            if (tareaField) {
                tareaField.options = tareas
                    .filter(t => t.tipo === 'ejecucion' || t.fase === 'ejecucion')
                    .map(t => ({ value: t.id, label: t.descripcion }));
            }
            this.showForm(schema, 'Parte de Trabajo', (data) => {
                data.proyecto = this.projectId;
                if (typeof data.trabajadores === 'string') {
                    data.trabajadores = data.trabajadores.split(',').map(s => s.trim()).filter(Boolean);
                }
                this.dataService.addParteTrabajo(data);
            });
        });
    }

    showAddForm() {
        this.eventBus.publish('toast', { message: 'Usa los botones internos', type: 'info' });
    }

    deleteItem(id) { this.dataService.deleteTarea(id); }
}