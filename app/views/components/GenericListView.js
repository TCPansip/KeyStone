import { TableRenderer } from './TableRenderer.js';
import { sanitizeHTML } from '../../utils/sanitize.js';

export class GenericListView {
    constructor(data, columns, config = {}) {
        this.data = data;
        this.columns = columns;
        this.config = {
            entityName: config.entityName || '',
            sortConfig: config.sortConfig || { key: null, direction: 'asc' },
            searchTerm: config.searchTerm || '',
            showSearch: config.showSearch !== false,
            showAddButton: config.showAddButton !== false,
            addButtonText: config.addButtonText || 'Nuevo',
            addButtonAction: config.addButtonAction || 'open-form',
            title: config.title || '',
            subtitle: config.subtitle || '',
            emptyMessage: config.emptyMessage || 'No hay elementos',
        };
    }

    render() {
        const cols = this.columns;
        const cfg = this.config;

        const tableRows = this.data.map(item => {
            const cells = cols.map(col => {
                let value = item[col.key];
                if (col.formatter) {
                    value = col.formatter(value, item);
                } else {
                    value = sanitizeHTML(String(value));
                }
                return `<td class="px-6 py-4 text-sm text-base-600 dark:text-base-400 text-${col.align || 'left'}">${value}</td>`;
            }).join('');
            return `<tr class="hover:bg-base-50 dark:hover:bg-base-800/50 cursor-pointer transition-colors" data-action="view-details" data-type="${cfg.entityName}" data-id="${sanitizeHTML(item.id)}">
                ${cells}
            </tr>`;
        }).join('');

        const mobileCards = this.data.map(item => {
            const mainValue = cols[0] ? (cols[0].formatter ? cols[0].formatter(item[cols[0].key], item) : sanitizeHTML(String(item[cols[0].key]))) : '';
            const details = cols.slice(1, 4).map(col => {
                const label = col.label;
                const value = col.formatter ? col.formatter(item[col.key], item) : sanitizeHTML(String(item[col.key]));
                return `<p class="flex items-center gap-2 truncate"><span class="text-base-500">${label}:</span> ${value}</p>`;
            }).join('');
            return `
            <div class="bg-white dark:bg-base-900 p-5 rounded-2xl shadow-card dark:shadow-card-dark border border-base-200 dark:border-base-800 cursor-pointer active:scale-95 transition-all hover:border-primary-300 dark:hover:border-primary-700" data-action="view-details" data-type="${cfg.entityName}" data-id="${sanitizeHTML(item.id)}">
                <h3 class="font-semibold text-base-900 dark:text-white mb-3">${mainValue}</h3>
                <div class="space-y-1.5 text-sm text-base-600 dark:text-base-300">
                    ${details}
                </div>
            </div>`;
        }).join('');

        const html = `
        <div class="space-y-6">
            <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 class="text-2xl font-bold text-base-900 dark:text-white tracking-tight">${sanitizeHTML(cfg.title)}</h1>
                    ${cfg.subtitle ? `<p class="text-base-500 text-sm mt-1">${sanitizeHTML(cfg.subtitle)}</p>` : ''}
                </div>
                <div class="flex w-full sm:w-auto gap-3">
                    ${cfg.showSearch ? `
                    <input type="search" data-action="search" placeholder="Buscar..." value="${sanitizeHTML(cfg.searchTerm)}" class="px-4 py-2.5 bg-base-100 dark:bg-base-800 border border-base-200 dark:border-base-700 rounded-full text-sm focus:ring-2 focus:ring-primary-500 outline-none w-full sm:w-64">
                    ` : ''}
                    ${cfg.showAddButton ? `
                    <button data-action="${cfg.addButtonAction}" class="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2.5 rounded-full font-semibold shadow-md hover:shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2">
                        <span class="material-symbols-outlined">add</span> ${sanitizeHTML(cfg.addButtonText)}
                    </button>` : ''}
                </div>
            </div>
            <div class="grid grid-cols-1 gap-4 md:hidden">
                ${mobileCards}
                ${this.data.length === 0 ? `<p class="text-base-500 col-span-full">${sanitizeHTML(cfg.emptyMessage)}</p>` : ''}
            </div>
            <div class="hidden md:block bg-white dark:bg-base-900 rounded-2xl shadow-card dark:shadow-card-dark border border-base-200 dark:border-base-800 overflow-hidden">
                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="bg-base-50 dark:bg-base-800/50 border-b border-base-200 dark:border-base-800">
                                ${cols.map(col => TableRenderer.renderHeaderCell(col.label, col.key, cfg.sortConfig, col.align || 'left')).join('')}
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-base-100 dark:divide-base-800">
                            ${tableRows}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>`;

        return sanitizeHTML(html);
    }
}