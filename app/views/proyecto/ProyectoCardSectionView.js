import { sanitizeHTML } from '../../utils/sanitize.js';

export class ProyectoCardSectionView {
    constructor(items, config = {}) {
        this.items = items;
        this.config = {
            entityType: config.entityType || '',
            fields: config.fields || [],
            statusBadge: config.statusBadge || (() => ''),
            emptyMessage: config.emptyMessage || 'No hay elementos',
            titleField: config.titleField || 'descripcion'
        };
    }

    render() {
        if (this.items.length === 0) {
            return `<p class="text-base-500 col-span-full">${sanitizeHTML(this.config.emptyMessage)}</p>`;
        }

        const cards = this.items.map(item => {
            const statusHtml = this.config.statusBadge(item);
            const titleValue = item[this.config.titleField] || item.id || '';
            const fieldsHtml = this.config.fields.map(field => {
                const value = item[field.key] !== undefined ? item[field.key] : '';
                return `<p class="text-sm text-base-500 mt-1 truncate">${sanitizeHTML(field.label)}: ${sanitizeHTML(String(value))}</p>`;
            }).join('');

            return `
            <div class="bg-base-50 dark:bg-base-800 p-4 rounded-xl shadow-sm cursor-pointer hover:ring-2 hover:ring-primary-500 transition-all"
                 data-action="view-details"
                 data-type="${this.config.entityType}"
                 data-id="${sanitizeHTML(item.id)}">
                <h4 class="font-semibold text-base-900 dark:text-white break-words">${sanitizeHTML(titleValue)}</h4>
                ${fieldsHtml}
                ${statusHtml ? `<div class="mt-2">${statusHtml}</div>` : ''}
            </div>`;
        }).join('');

        return `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">${cards}</div>`;
    }
}