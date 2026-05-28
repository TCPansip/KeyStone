import { getBadgeColor } from '../../utils/format.js';
import { TableRenderer } from '../components/TableRenderer.js';

export class ClienteListView {
    constructor(clients, sortConfig, searchTerm) {
        this.clients = clients;
        this.sortConfig = sortConfig;
        this.searchTerm = searchTerm;
    }

    render() {
        return `
        <div class="space-y-6">
            <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 class="text-3xl font-extrabold text-blue-950 dark:text-blue-50 tracking-tight">Directorio de Clientes</h1>
                    <p class="text-slate-500 font-medium">CRM y fidelización comercial</p>
                </div>
                <div class="flex w-full md:w-auto gap-3">
                    <input type="search" data-action="search" placeholder="Buscar..." value="${this.searchTerm}" class="px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-full text-sm focus:ring-2 focus:ring-blue-500 outline-none w-full md:w-64">
                    <button data-action="open-form" class="flex-1 md:flex-none bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full font-bold shadow-md hover:shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95">
                        <span class="material-symbols-outlined">person_add</span> Nuevo
                    </button>
                </div>
            </div>
            <!-- Mobile Cards -->
            <div class="grid grid-cols-1 gap-5 md:hidden">
                ${this.clients.map(c => `
                    <div class="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-md border border-slate-200 dark:border-slate-800 cursor-pointer active:scale-95 transition-all hover:border-blue-400" data-action="view-details" data-type="Cliente" data-id="${c.id}">
                        <div class="flex justify-between items-start mb-4">
                            <h3 class="font-black text-xl text-slate-800 dark:text-slate-100">${c.nombre}</h3>
                            <span class="px-3 py-1 rounded-lg text-xs font-bold ${getBadgeColor(c.estado_captacion)}">${c.estado_captacion.toUpperCase()}</span>
                        </div>
                        <div class="space-y-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                            <p class="flex items-center gap-2"><span class="material-symbols-outlined text-blue-500" style="font-size:18px">mail</span> ${c.email}</p>
                            <p class="flex items-center gap-2"><span class="material-symbols-outlined text-blue-500" style="font-size:18px">call</span> ${c.telefono}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
            <!-- Desktop Table -->
            <div class="bg-white dark:bg-slate-900 rounded-3xl shadow-lg border border-slate-200 dark:border-slate-800 overflow-hidden hidden md:block">
                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="bg-blue-50/80 dark:bg-blue-900/20">
                                ${TableRenderer.renderHeaderCell('Nombre', 'nombre', this.sortConfig)}
                                ${TableRenderer.renderHeaderCell('Email', 'email', this.sortConfig)}
                                ${TableRenderer.renderHeaderCell('Teléfono', 'telefono', this.sortConfig)}
                                ${TableRenderer.renderHeaderCell('Estado', 'estado_captacion', this.sortConfig)}
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                            ${this.clients.map(c => `
                                <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors cursor-pointer group active:bg-blue-50" data-action="view-details" data-type="Cliente" data-id="${c.id}">
                                    <td class="px-6 py-5 font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors flex items-center gap-3">
                                        <div class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-blue-600 group-hover:bg-blue-100">
                                            <span class="material-symbols-outlined" style="font-size:16px">business</span>
                                        </div>
                                        ${c.nombre}
                                    </td>
                                    <td class="px-6 py-5 text-sm font-medium text-slate-500 dark:text-slate-400">${c.email}</td>
                                    <td class="px-6 py-5 text-sm font-medium text-slate-500 dark:text-slate-400">${c.telefono}</td>
                                    <td class="px-6 py-5">
                                        <span class="px-3 py-1.5 rounded-lg text-xs font-bold ${getBadgeColor(c.estado_captacion)}">${c.estado_captacion.toUpperCase()}</span>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>`;
    }
}