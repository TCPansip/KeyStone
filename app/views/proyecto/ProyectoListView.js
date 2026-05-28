import { formatCents, getBadgeColor } from '../../utils/format.js';
import { sanitizeHTML } from '../../utils/sanitize.js';

export class ProyectoListView {
    constructor(projects, sortConfig, searchTerm) {
        this.projects = projects;
        this.sortConfig = sortConfig;
        this.searchTerm = searchTerm || '';
    }

    render() {
        const cards = this.projects.map(proj => this.renderProjectCard(proj)).join('');

        const html = `
        <div class="space-y-6">
            <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 class="text-2xl font-bold text-base-900 dark:text-white tracking-tight">Proyectos de Obra</h1>
                    <p class="text-base-500 text-sm mt-1">Gestión integral y progreso de construcciones</p>
                </div>
                <div class="flex w-full sm:w-auto gap-3">
                    <input type="search" data-action="search" placeholder="Buscar proyectos..." value="${sanitizeHTML(this.searchTerm)}" class="px-4 py-2.5 bg-base-100 dark:bg-base-800 border border-base-200 dark:border-base-700 rounded-full text-sm focus:ring-2 focus:ring-primary-500 outline-none w-full sm:w-64">
                    <button data-action="open-form" class="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2.5 rounded-full font-semibold shadow-md hover:shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2">
                        <span class="material-symbols-outlined">add</span> Nuevo Proyecto
                    </button>
                </div>
            </div>

            ${this.projects.length > 0 ? `
            <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                ${cards}
            </div>` : `<p class="text-base-500">No hay proyectos.</p>`}
        </div>`;

        return sanitizeHTML(html);
    }

    renderProjectCard(proj) {
        const progress = Math.round((proj.coste / proj.presupuesto) * 100) || 0;
        return `
        <div class="bg-white dark:bg-base-900 rounded-2xl shadow-card dark:shadow-card-dark border border-base-200 dark:border-base-800 flex flex-col hover:-translate-y-1 hover:shadow-soft dark:hover:shadow-soft-dark transition-all duration-300 cursor-pointer group active:scale-95" data-action="view-details" data-type="Proyecto" data-id="${sanitizeHTML(proj.id)}">
            <div class="p-5 flex-1 relative overflow-hidden">
                <div class="absolute -right-6 -top-6 text-base-100 dark:text-base-800/50 transform rotate-12 group-hover:scale-110 transition-transform duration-500">
                    <span class="material-symbols-outlined" style="font-size: 100px">architecture</span>
                </div>
                <div class="relative z-10">
                    <div class="flex justify-between items-start mb-4">
                        <span class="px-2.5 py-1 rounded-lg text-xs font-semibold ${getBadgeColor(proj.estado)} tracking-wide">${proj.estado.toUpperCase()}</span>
                        <button class="p-1.5 -mr-1.5 rounded-lg hover:bg-base-100 dark:hover:bg-base-800 transition-colors text-base-400" onclick="event.stopPropagation()">
                            <span class="material-symbols-outlined text-lg">more_vert</span>
                        </button>
                    </div>
                    <h3 class="text-lg font-bold text-base-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors truncate">${sanitizeHTML(proj.nombre)}</h3>
                    <p class="text-sm text-base-500 flex items-center gap-1.5 mb-5 bg-base-50 dark:bg-base-800/50 inline-flex px-2.5 py-1 rounded-lg">
                        <span class="material-symbols-outlined text-primary-600 text-base">person</span> ${sanitizeHTML(proj.cliente)}
                    </p>
                    <div class="space-y-2">
                        <div class="flex justify-between text-xs">
                            <span class="font-medium text-base-500">Gasto vs Presupuesto</span>
                            <span class="font-bold text-primary-700 dark:text-primary-400">${progress}%</span>
                        </div>
                        <div class="w-full bg-base-100 dark:bg-base-800 rounded-full h-2 overflow-hidden">
                            <div class="bg-primary-600 h-2 rounded-full" style="width: ${progress}%"></div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="px-5 py-3 bg-base-50 dark:bg-base-800/50 border-t border-base-200 dark:border-base-700 flex justify-between items-center mt-auto rounded-b-2xl group-hover:bg-primary-50 dark:group-hover:bg-primary-900/20 transition-colors">
                <span class="text-xs font-semibold text-base-500 dark:text-base-400 capitalize tracking-wide">${sanitizeHTML(proj.fase)}</span>
                <span class="flex items-center text-primary-600 dark:text-primary-400 text-xs font-bold gap-1 group-hover:translate-x-1 transition-transform">
                    Detalles <span class="material-symbols-outlined text-sm">chevron_right</span>
                </span>
            </div>
        </div>`;
    }
}