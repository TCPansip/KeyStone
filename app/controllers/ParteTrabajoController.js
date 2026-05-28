import { BaseListController } from './BaseListController.js';
import { ModalView } from '../views/components/ModalView.js';
import { FormBuilder } from '../views/components/FormBuilder.js';
import parteTrabajoSchema from '../forms/schemas/parteTrabajo.json' with { type: 'json' };
import parteTrabajoListConfig from '../config/lists/parteTrabajo.json' with { type: 'json' };

export class ParteTrabajoController extends BaseListController {
    constructor(container) {
        super(container);
        this.entityName = 'Parte de Trabajo';
        this.listConfig = JSON.parse(JSON.stringify(parteTrabajoListConfig));
        const costeCol = this.listConfig.columns.find(c => c.key === 'coste');
        if (costeCol) costeCol.formatter = (v) => v ? (v / 100).toFixed(0) + ' €' : '-';
        this.formSchema = null; // se construye dinámicamente
        this.detailConfig = {
            fields: ['tarea_id', 'fecha_inicio', 'descripcion', 'tipo_duracion', 'trabajadores'],
            labels: { 'tarea_id': 'Tarea', 'trabajadores': 'Trabajadores' },
            formatters: { 'trabajadores': (v) => Array.isArray(v) ? v.join(', ') : v }
        };
    }

    async getFilteredData() {
        let data = await super.getFilteredData();   // <-- ¡Importante el await!
        const trabajadores = await this.dataService.getTrabajadores();
        return data.map(item => ({
            ...item,
            coste: this.calcularCoste(item, trabajadores)
        }));
    }

    calcularCoste(parte, trabajadores) {
        const dias = parte.tipo_duracion === 'diario' ? 1 : parte.tipo_duracion === 'semanal' ? 5 : 20;
        let total = 0;
        (parte.trabajadores || []).forEach(trabId => {
            const trab = trabajadores.find(t => t.id === trabId);
            if (trab) total += trab.coste_diario * dias;
        });
        return total;
    }

    async getData() { return this.dataService.getPartesTrabajo(); }
    async deleteItem(id) { await this.dataService.deleteParteTrabajo(id); }

    // ── Formulario personalizado (creación y edición) ──
    showForm() {
        this._renderParteTrabajoModal(null);
    }

    showDetail(item) {
        this._renderParteTrabajoModal(item);
    }

    async _renderParteTrabajoModal(item = null) {
        const isEdit = !!item;
        const modal = new ModalView();

        // Obtener proyectos activos en ejecución
        const todosProyectos = await this.dataService.getProjects();
        const proyectosEjecucion = todosProyectos.filter(p => p.estado === 'activo' && p.fase === 'ejecucion');

        // Obtener todos los trabajadores
        const todosTrabajadores = await this.dataService.getTrabajadores();

        // Tareas del proyecto inicial (si se está editando)
        let tareasDisponibles = [];
        if (isEdit && item.proyecto) {
            const tareas = await this.dataService.getTareasByProject(item.proyecto);
            tareasDisponibles = tareas.filter(t => t.tipo === 'ejecucion');
        }

        // Estado de trabajadores seleccionados
        let trabajadoresSeleccionados = isEdit ? [...item.trabajadores] : [];
        if (trabajadoresSeleccionados.length === 0) trabajadoresSeleccionados.push('');

        // Función para generar los selects de trabajadores
        const renderTrabajadorSelects = () => {
            let html = '';
            trabajadoresSeleccionados.forEach((id, index) => {
                const opciones = todosTrabajadores
                    .filter(t => !trabajadoresSeleccionados.includes(t.id) || t.id === id)
                    .map(t => `<option value="${t.id}" ${t.id === id ? 'selected' : ''}>${t.nombre}</option>`)
                    .join('');
                html += `
                <div class="flex items-center gap-2 mb-2">
                    <select class="trabajador-select px-4 py-2.5 bg-base-100 dark:bg-base-800 border border-base-200 dark:border-base-700 rounded-xl text-sm flex-1">
                        <option value="">Seleccionar trabajador</option>
                        ${opciones}
                    </select>
                    <button type="button" class="btn btn-delete px-2 py-1 remove-trabajador-btn">
                        <span class="material-symbols-outlined text-base">remove</span>
                    </button>
                </div>`;
            });
            return html;
        };

        // HTML del formulario
        const bodyHtml = `
        <div class="space-y-4">
            <div class="flex flex-col gap-1.5">
                <label class="text-sm font-medium text-base-700 dark:text-base-300">Proyecto</label>
                <select id="pt-proyecto" class="px-4 py-2.5 bg-base-100 dark:bg-base-800 border border-base-200 dark:border-base-700 rounded-xl text-sm">
                    ${proyectosEjecucion.map(p => `<option value="${p.id}" ${isEdit && item.proyecto === p.id ? 'selected' : ''}>${p.nombre}</option>`).join('')}
                </select>
            </div>
            <div class="flex flex-col gap-1.5">
                <label class="text-sm font-medium text-base-700 dark:text-base-300">Tarea</label>
                <select id="pt-tarea" class="px-4 py-2.5 bg-base-100 dark:bg-base-800 border border-base-200 dark:border-base-700 rounded-xl text-sm">
                    ${tareasDisponibles.map(t => `<option value="${t.id}" ${isEdit && item.tarea_id === t.id ? 'selected' : ''}>${t.descripcion}</option>`).join('') || '<option value="">Seleccione proyecto primero</option>'}
                </select>
            </div>
            <div class="flex flex-col gap-1.5">
                <label class="text-sm font-medium text-base-700 dark:text-base-300">Fecha inicio</label>
                <input type="date" id="pt-fecha" class="px-4 py-2.5 bg-base-100 dark:bg-base-800 border border-base-200 dark:border-base-700 rounded-xl text-sm" value="${isEdit ? item.fecha_inicio : ''}">
            </div>
            <div class="flex flex-col gap-1.5">
                <label class="text-sm font-medium text-base-700 dark:text-base-300">Descripción</label>
                <input type="text" id="pt-descripcion" class="px-4 py-2.5 bg-base-100 dark:bg-base-800 border border-base-200 dark:border-base-700 rounded-xl text-sm" value="${isEdit ? item.descripcion : ''}">
            </div>
            <div class="flex flex-col gap-1.5">
                <label class="text-sm font-medium text-base-700 dark:text-base-300">Tipo duración</label>
                <select id="pt-duracion" class="px-4 py-2.5 bg-base-100 dark:bg-base-800 border border-base-200 dark:border-base-700 rounded-xl text-sm">
                    <option value="diario" ${isEdit && item.tipo_duracion === 'diario' ? 'selected' : ''}>Diario</option>
                    <option value="semanal" ${isEdit && item.tipo_duracion === 'semanal' ? 'selected' : ''}>Semanal</option>
                    <option value="mensual" ${isEdit && item.tipo_duracion === 'mensual' ? 'selected' : ''}>Mensual</option>
                </select>
            </div>
            <div class="flex flex-col gap-1.5">
                <label class="text-sm font-medium text-base-700 dark:text-base-300">Trabajadores</label>
                <div id="trabajadores-container">
                    ${renderTrabajadorSelects()}
                </div>
                <button type="button" id="add-trabajador-btn" class="btn btn-primary self-start mt-2">
                    <span class="material-symbols-outlined">add</span> Añadir trabajador
                </button>
            </div>
        </div>`;

        modal.show({
            title: isEdit ? 'Editar Parte de Trabajo' : 'Nuevo Parte de Trabajo',
            body: bodyHtml,
            onDelete: isEdit ? () => {
                this.deleteItem(item.id);
                modal.close();
                this.eventBus.publish('toast', { message: 'Parte de trabajo eliminado', type: 'success' });
                this.renderList();
            } : undefined,
            onSave: () => {
                const data = {
                    proyecto: document.getElementById('pt-proyecto').value,
                    tarea_id: document.getElementById('pt-tarea').value,
                    fecha_inicio: document.getElementById('pt-fecha').value,
                    descripcion: document.getElementById('pt-descripcion').value,
                    tipo_duracion: document.getElementById('pt-duracion').value,
                    trabajadores: []
                };
                document.querySelectorAll('#trabajadores-container .trabajador-select').forEach(sel => {
                    if (sel.value) data.trabajadores.push(sel.value);
                });

                if (isEdit) {
                    this.updateItem(item.id, data);
                    this.eventBus.publish('toast', { message: 'Parte de trabajo actualizado', type: 'success' });
                } else {
                    this.addItem(data);
                    this.eventBus.publish('toast', { message: 'Parte de trabajo creado', type: 'success' });
                }
                modal.close();
                this.renderList();
            }
        });

        // Configurar dinámica de selects (después de que el modal esté en el DOM)
        setTimeout(() => {
            const proyectoSelect = document.getElementById('pt-proyecto');
            const tareaSelect = document.getElementById('pt-tarea');
            const container = document.getElementById('trabajadores-container');
            const addBtn = document.getElementById('add-trabajador-btn');

            const cargarTareas = async () => {
                const proyId = proyectoSelect.value;
                const tareas = await this.dataService.getTareasByProject(proyId);
                const filtradas = tareas.filter(t => t.tipo === 'ejecucion');
                tareaSelect.innerHTML = filtradas.map(t => `<option value="${t.id}">${t.descripcion}</option>`).join('');
            };
            proyectoSelect.addEventListener('change', cargarTareas);
            if (isEdit) cargarTareas();

            const actualizarSelects = () => {
                const allSelects = container.querySelectorAll('.trabajador-select');
                const valores = [];
                allSelects.forEach(s => { if (s.value) valores.push(s.value); });

                allSelects.forEach(s => {
                    const current = s.value;
                    s.querySelectorAll('option').forEach(opt => {
                        if (opt.value && opt.value !== current) {
                            opt.disabled = valores.includes(opt.value);
                        }
                    });
                });
                trabajadoresSeleccionados = [];
                allSelects.forEach(s => { if (s.value) trabajadoresSeleccionados.push(s.value); });
                if (trabajadoresSeleccionados.length === 0) trabajadoresSeleccionados.push('');
            };

            addBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const div = document.createElement('div');
                div.className = 'flex items-center gap-2 mb-2';
                div.innerHTML = `
                    <select class="trabajador-select px-4 py-2.5 bg-base-100 dark:bg-base-800 border border-base-200 dark:border-base-700 rounded-xl text-sm flex-1">
                        <option value="">Seleccionar trabajador</option>
                        ${todosTrabajadores.map(t => `<option value="${t.id}">${t.nombre}</option>`).join('')}
                    </select>
                    <button type="button" class="btn btn-delete px-2 py-1 remove-trabajador-btn">
                        <span class="material-symbols-outlined text-base">remove</span>
                    </button>`;
                container.appendChild(div);
                div.querySelector('.remove-trabajador-btn').addEventListener('click', (ev) => {
                    ev.preventDefault();
                    ev.stopPropagation();
                    div.remove();
                    actualizarSelects();
                });
                div.querySelector('.trabajador-select').addEventListener('change', actualizarSelects);
                actualizarSelects();
            });

            container.querySelectorAll('.trabajador-select').forEach(sel => {
                sel.addEventListener('change', actualizarSelects);
            });
            container.querySelectorAll('.remove-trabajador-btn').forEach(btn => {
                btn.addEventListener('click', (ev) => {
                    ev.preventDefault();
                    ev.stopPropagation();
                    btn.closest('.flex').remove();
                    actualizarSelects();
                });
            });

            actualizarSelects();
        }, 100);
    }

    async addItem(data) {
        if (typeof data.trabajadores === 'string') data.trabajadores = data.trabajadores.split(',').map(s => s.trim()).filter(Boolean);
        await this.dataService.addParteTrabajo(data);
    }

    async updateItem(id, data) {
        if (typeof data.trabajadores === 'string') data.trabajadores = data.trabajadores.split(',').map(s => s.trim()).filter(Boolean);
        await this.dataService.updateParteTrabajo(id, data);
    }
}