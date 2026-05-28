import { BaseSectionController } from '../BaseSectionController.js';
import { ProyectoCardSectionView } from '../../views/proyecto/ProyectoCardSectionView.js';
import { TareaDetailView } from '../../views/tarea/TareaDetailView.js';
import tareaSchema from '../../forms/schemas/tarea.json' with { type: 'json' };

export class ProyectoPlanificacionController extends BaseSectionController {
    async renderContent() {
        const tareas = await this.dataService.getTareasByProject(this.projectId)
            .then(data => data.filter(t => t.fase === 'planificacion' || t.tipo === 'planificacion'));
        const view = new ProyectoCardSectionView(tareas, {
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
            emptyMessage: 'No hay tareas de planificación'
        });
        this.targetContainer.innerHTML = view.render();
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
    }

    showAddForm() {
        const schema = JSON.parse(JSON.stringify(tareaSchema));
        schema.title = 'Nueva Tarea de Planificación';
        const tipoField = schema.fields.find(f => f.name === 'tipo');
        if (tipoField) {
            tipoField.options = [{ value: 'planificacion', label: 'Planificación' }];
            tipoField.value = 'planificacion';
        }
        this.dataService.getTrabajadores().then(trabajadores => {
            const respField = schema.fields.find(f => f.name === 'responsable');
            if (respField) respField.options = trabajadores.map(t => ({ value: t.id, label: t.nombre }));
            this.showForm(schema, 'Tarea', (data) => {
                data.tipo = 'planificacion';
                data.fase = 'planificacion';
                data.proyecto_id = this.projectId;
                if (data.dependencias && typeof data.dependencias === 'string') {
                    data.dependencias = data.dependencias.split(',').map(s => s.trim()).filter(Boolean);
                }
                this.dataService.addTarea(data);
            });
        });
    }

    deleteItem(id) { this.dataService.deleteTarea(id); }
}