import { TableRenderer } from '../components/TableRenderer.js';
import { formatCurrency } from '../../utils/format.js';

export class FacturaListView {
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
                    <h1 class="text-3xl font-extrabold text-blue-950 dark:text-blue-50 tracking-tight">Facturas</h1>
                    <p class="text-slate-500 font-medium">Control de facturación</p>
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
                ${this.data.map(f => `
                    <div class="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-md border border-slate-200 dark:border-slate-800 cursor-pointer active:scale-95 transition-all hover:border-blue-400" data-action="view-details" data-type="Factura" data-id="${f.id}">
                        <div class="text-xs font-black tracking-widest text-blue-600 dark:text-blue-400 mb-2">${f.id}</div>
                        <h3 class="font-bold text-lg text-slate-800 dark:text-slate-100 mb-1">${f.proveedor}</h3>
                        <p class="text-sm text-slate-500">Proyecto: ${f.proyecto}</p>
                        <div class="flex justify-between items-center mt-2">
                            <span class="font-bold text-emerald-600">${formatCurrency(f.importe)}</span>
                            <span class="px-2 py-1 rounded-full text-xs font-bold ${f.pagada ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}">${f.pagada ? 'Pagada' : 'Pendiente'}</span>
                        </div>
                        <p class="text-xs text-slate-400 mt-1">${f.fecha_emision}</p>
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
                                ${TableRenderer.renderHeaderCell('Proveedor', 'proveedor', this.sortConfig)}
                                ${TableRenderer.renderHeaderCell('Proyecto', 'proyecto', this.sortConfig)}
                                ${TableRenderer.renderHeaderCell('Importe', 'importe', this.sortConfig, 'right')}
                                ${TableRenderer.renderHeaderCell('Fecha', 'fecha_emision', this.sortConfig)}
                                ${TableRenderer.renderHeaderCell('Estado', 'pagada', this.sortConfig)}
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                            ${this.data.map(f => `
                                <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/80 cursor-pointer group transition-colors active:bg-blue-50" data-action="view-details" data-type="Factura" data-id="${f.id}">
                                    <td class="px-6 py-5 text-sm font-bold text-blue-600">${f.id}</td>
                                    <td class="px-6 py-5 font-medium">${f.proveedor}</td>
                                    <td class="px-6 py-5">${f.proyecto}</td>
                                    <td class="px-6 py-5 text-right font-bold text-emerald-600">${formatCurrency(f.importe)}</td>
                                    <td class="px-6 py-5">${f.fecha_emision}</td>
                                    <td class="px-6 py-5"><span class="px-2 py-1 rounded-full text-xs font-bold ${f.pagada ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}">${f.pagada ? 'Pagada' : 'Pendiente'}</span></td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>`;
    }
}