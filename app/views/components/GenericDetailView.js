import { sanitizeHTML } from '../../utils/sanitize.js';

export class GenericDetailView {
    constructor(item, options = {}) {
        this.item = item;
        this.options = {
            fields: options.fields || Object.keys(item),
            labels: options.labels || {},
            formatters: options.formatters || {},
            editable: options.editable || false,
            schemaFields: options.schemaFields || []
        };
    }

    render() {
        const fields = this.options.fields;
        const labels = this.options.labels;
        const formatters = this.options.formatters;
        const editable = this.options.editable;
        const schemaFields = this.options.schemaFields;

        const rows = fields.map(key => {
            const value = this.item[key] !== undefined ? this.item[key] : '';
            const label = labels[key] || key.replace(/_/g, ' ');
            const schemaField = schemaFields.find(f => f.name === key);
            const fieldType = schemaField?.type || 'text';
            const fieldOptions = schemaField?.options || null;

            // Modo solo lectura
            if (!editable) {
                const displayValue = formatters[key] ? formatters[key](value) : value;
                return `
                <div class="flex flex-col border-b border-base-100 dark:border-base-800 pb-4 last:border-0 hover:bg-base-50 dark:hover:bg-base-800/50 p-3 rounded-lg transition-colors cursor-default">
                    <span class="text-[11px] font-extrabold text-base-400 uppercase tracking-widest mb-1">${sanitizeHTML(label)}</span>
                    <span class="text-sm font-medium text-base-900 dark:text-white">${typeof displayValue === 'string' ? sanitizeHTML(displayValue) : displayValue}</span>
                </div>`;
            }

            // No editable: id
            if (key === 'id') return null;

            // Booleano -> select
            if (typeof value === 'boolean') {
                return `
                <div class="flex flex-col gap-1.5 mb-5">
                    <label class="text-sm font-medium text-base-700 dark:text-base-300">${sanitizeHTML(label)}</label>
                    <div class="relative">
                        <select name="${sanitizeHTML(key)}" class="appearance-none w-full px-3 py-2.5 pr-10 bg-base-100 dark:bg-base-800 border border-base-200 dark:border-base-700 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none text-sm font-medium">
                            <option value="true" ${value ? 'selected' : ''}>Sí</option>
                            <option value="false" ${!value ? 'selected' : ''}>No</option>
                        </select>
                        <span class="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-base-400 pointer-events-none">expand_more</span>
                    </div>
                </div>`;
            }

            // Array -> texto
            if (Array.isArray(value)) {
                const displayValue = value.join(', ');
                return `
                <div class="flex flex-col gap-1.5 mb-5">
                    <label class="text-sm font-medium text-base-700 dark:text-base-300">${sanitizeHTML(label)}</label>
                    <input type="text" name="${sanitizeHTML(key)}" value="${sanitizeHTML(displayValue)}" class="px-3 py-2.5 bg-base-100 dark:bg-base-800 border border-base-200 dark:border-base-700 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none text-sm">
                </div>`;
            }

            // Select con opciones
            if (fieldOptions && fieldOptions.length > 0) {
                return `
                <div class="flex flex-col gap-1.5 mb-5">
                    <label class="text-sm font-medium text-base-700 dark:text-base-300">${sanitizeHTML(label)}</label>
                    <div class="relative">
                        <select name="${sanitizeHTML(key)}" class="appearance-none w-full px-3 py-2.5 pr-10 bg-base-100 dark:bg-base-800 border border-base-200 dark:border-base-700 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none text-sm font-medium">
                            ${fieldOptions.map(opt => `<option value="${opt.value}" ${value === opt.value ? 'selected' : ''}>${sanitizeHTML(opt.label)}</option>`).join('')}
                        </select>
                        <span class="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-base-400 pointer-events-none">expand_more</span>
                    </div>
                </div>`;
            }

            // Tipos específicos
            switch (fieldType) {
                case 'number':
                    return `
                    <div class="flex flex-col gap-1.5 mb-5">
                        <label class="text-sm font-medium text-base-700 dark:text-base-300">${sanitizeHTML(label)}</label>
                        <input type="number" name="${sanitizeHTML(key)}" value="${sanitizeHTML(String(value))}" class="px-3 py-2.5 bg-base-100 dark:bg-base-800 border border-base-200 dark:border-base-700 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none text-sm">
                    </div>`;
                case 'date':
                    return `
                    <div class="flex flex-col gap-1.5 mb-5">
                        <label class="text-sm font-medium text-base-700 dark:text-base-300">${sanitizeHTML(label)}</label>
                        <input type="date" name="${sanitizeHTML(key)}" value="${sanitizeHTML(String(value))}" class="px-3 py-2.5 bg-base-100 dark:bg-base-800 border border-base-200 dark:border-base-700 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none text-sm">
                    </div>`;
                case 'email':
                    return `
                    <div class="flex flex-col gap-1.5 mb-5">
                        <label class="text-sm font-medium text-base-700 dark:text-base-300">${sanitizeHTML(label)}</label>
                        <input type="email" name="${sanitizeHTML(key)}" value="${sanitizeHTML(String(value))}" class="px-3 py-2.5 bg-base-100 dark:bg-base-800 border border-base-200 dark:border-base-700 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none text-sm">
                    </div>`;
                default:
                    return `
                    <div class="flex flex-col gap-1.5 mb-5">
                        <label class="text-sm font-medium text-base-700 dark:text-base-300">${sanitizeHTML(label)}</label>
                        <input type="text" name="${sanitizeHTML(key)}" value="${sanitizeHTML(String(value))}" class="px-3 py-2.5 bg-base-100 dark:bg-base-800 border border-base-200 dark:border-base-700 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none text-sm">
                    </div>`;
            }
        }).filter(row => row !== null).join('');

        const html = `<div>${rows}</div>`;
        return sanitizeHTML(html);
    }
}