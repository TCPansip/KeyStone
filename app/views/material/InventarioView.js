import { formatCents } from '../../utils/format.js';
import { TableRenderer } from '../components/TableRenderer.js';

export class InventarioView {
    constructor(materials, sortConfig, searchTerm) {
        this.materials = materials;
        this.sortConfig = sortConfig;
        this.searchTerm = searchTerm;
    }

    render() {
        return `
        <div class="space-y-6">
            <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 class="text-3xl font-extrabold text-blue-950 dark:text-blue-50 tracking-tight">Catálogo de Materiales</h1>
                    <p class="text-slate-500 font-medium">Gestión de suministros y costes unitarios</p>
                </div>
                <div class="flex w-full md:w-auto gap-3">
                    <input type="search" data-action="search" placeholder="Buscar..." value="${this.searchTerm}" class="px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-full text-sm focus:ring-2 focus:ring-blue-500 outline-none w-full md:w-64">
                    <button data-action="open-form" class="flex-1 md:flex-none bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full font-bold shadow-md hover:shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95">
                        <span class="material-symbols-outlined">add</span> Añadir
                    </button>
                </div>
            </div>
            <!-- Mobile -->
            <div class="grid grid-cols-1 gap-5 md:hidden">
                ${this.materials.map(m => `
                    <div class="bg-slate-50 dark:bg-slate-800 p-5 rounded-2xl cursor-pointer active:scale-95 transition-all hover:shadow-md border border-slate-200 dark:border-slate-700 hover:border-blue-400" data-action="view-details" data-type="Material" data-id="${m.id}">
                        <div class="text-xs font-black tracking-widest text-blue-600 dark:text-blue-400 mb-2">${m.id}</div>
                        <h3 class="font-bold text-lg text-slate-800 dark:text-slate-100 mb-3">${m.name}</h3>
                        <div class="flex justify-between items-center text-sm">
                            <span class="font-medium text-slate-500 bg-white dark:bg-slate-900 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700">${m.category}</span>
                            <span class="font-black ${m.stock < 50 ? 'text-red-600 bg-red-50 dark:bg-red-900/30 px-2 py-1 rounded-md' : 'text-slate-700 dark:text-slate-200'}">${m.stock} <span class="font-normal text-xs text-slate-500">${m.unit}s</span></span>
                        </div>
                    </div>
                `).join('')}
            </div>
            <!-- Desktop -->
            <div class="bg-white dark:bg-slate-900 rounded-3xl shadow-lg border border-slate-200 dark:border-slate-800 overflow-hidden hidden md:block">
                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="bg-blue-50/80 dark:bg-blue-900/20">
                                ${TableRenderer.renderHeaderCell('Ref. / Material', 'name', this.sortConfig)}
                                ${TableRenderer.renderHeaderCell('Familia', 'category', this.sortConfig)}
                                ${TableRenderer.renderHeaderCell('Stock', 'stock', this.sortConfig, 'right')}
                                ${TableRenderer.renderHeaderCell('Coste Unit.', 'coste', this.sortConfig, 'right')}
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                            ${this.materials.map(m => `
                                <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/80 cursor-pointer group transition-colors active:bg-blue-50" data-action="view-details" data-type="Material" data-id="${m.id}">
                                    <td class="px-6 py-5">
                                        <div class="text-[10px] font-black tracking-widest text-blue-600 dark:text-blue-400 mb-1 uppercase">${m.id}</div>
                                        <div class="font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 transition-colors">${m.name}</div>
                                    </td>
                                    <td class="px-6 py-5 text-sm font-medium text-slate-500 dark:text-slate-400">
                                        <span class="bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700">${m.category}</span>
                                    </td>
                                    <td class="px-6 py-5 text-right font-black text-lg ${m.stock < 50 ? 'text-red-600' : 'text-slate-700 dark:text-slate-300'}">
                                        ${m.stock} <span class="text-xs font-semibold text-slate-400 tracking-wide uppercase">${m.unit}s</span>
                                    </td>
                                    <td class="px-6 py-5 text-right text-sm font-bold text-emerald-600 dark:text-emerald-400">${formatCents(m.coste)}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>`;
    }
}