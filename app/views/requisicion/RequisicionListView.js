import { TableRenderer } from '../components/TableRenderer.js';

export class RequisicionListView {
    constructor(data, sortConfig, searchTerm) {
        this.data = data;
        this.sortConfig = sortConfig;
        this.searchTerm = searchTerm;
    }

    render() {
        return `
        <div class="space-y-6">
            <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 class="text-3xl font-extrabold text-blue-950 dark:text-blue-50 tracking-tight">Requisiciones</h1>
                    <p class="text-slate-500 font-medium">Solicitudes de material para obra</p>
                </div>
                <div class="flex w-full md:w-auto gap-3">
                    <input type="search" data-action="search" placeholder="Buscar..." value="${this.searchTerm}" class="px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-full text-sm focus:ring-2 focus:ring-blue-500 outline-none w-full md:w-64">
                    <button data-action="open-form" class="flex-1 md:flex-none bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full font-bold shadow-md hover:shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95">
                        <span class="material-symbols-outlined">add</span> Nueva
                    </button>
                </div>
            </div>
            <!-- Mobile Cards -->
            <div class="grid grid-cols-1 gap-5 md:hidden">
                ${this.data.map(r => `
                    <div class="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-md border border-slate-200 dark:border-slate-800 cursor-pointer active:scale-95 transition-all hover:border-blue-400" data-action="view-details" data-type="Requisicion" data-id="${r.id}">
                        <div class="text-xs font-black tracking-widest text-blue-600 dark:text-blue-400 mb-2">${r.id}</div>
                        <h3 class="font-bold text-lg text-slate-800 dark:text-slate-100 mb-1">${r.material}</h3>
                        <p class="text-sm text-slate-500">Proyecto: ${r.proyecto}</p>
                        <div class="flex justify-between items-center mt-3">
                            <span class="font-bold">Cant: ${r.cantidad}</span>
                            <span class="px-2 py-1 rounded-full text-xs font-bold ${r.estado === 'aprobada' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">${r.estado}</span>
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
                                ${TableRenderer.renderHeaderCell('ID', 'id', this.sortConfig)}
                                ${TableRenderer.renderHeaderCell('Proyecto', 'proyecto', this.sortConfig)}
                                ${TableRenderer.renderHeaderCell('Material', 'material', this.sortConfig)}
                                ${TableRenderer.renderHeaderCell('Cantidad', 'cantidad', this.sortConfig, 'right')}
                                ${TableRenderer.renderHeaderCell('Estado', 'estado', this.sortConfig)}
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                            ${this.data.map(r => `
                                <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/80 cursor-pointer group transition-colors active:bg-blue-50" data-action="view-details" data-type="Requisicion" data-id="${r.id}">
                                    <td class="px-6 py-5 text-sm font-bold text-blue-600">${r.id}</td>
                                    <td class="px-6 py-5">${r.proyecto}</td>
                                    <td class="px-6 py-5">${r.material}</td>
                                    <td class="px-6 py-5 text-right font-bold">${r.cantidad}</td>
                                    <td class="px-6 py-5"><span class="px-2 py-1 rounded-full text-xs font-bold ${r.estado === 'aprobada' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">${r.estado}</span></td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>`;
    }
}