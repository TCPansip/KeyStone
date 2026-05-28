import { sanitizeHTML } from '../../utils/sanitize.js';

export class FileManagerView {
    constructor(items, config = {}) {
        this.items = items;
        this.config = {
            entityName: config.entityName || 'Documento',
            title: config.title || 'Documentos',
            subtitle: config.subtitle || '',
            showAddButton: config.showAddButton !== false,
            addButtonAction: config.addButtonAction || 'open-form',
            emptyMessage: config.emptyMessage || 'No hay documentos',
            onPreview: config.onPreview || null,
            onDownload: config.onDownload || null,
            onDelete: config.onDelete || null,
        };
    }

    render() {
        const cfg = this.config;

        const cards = this.items.map(item => {
            const ext = (item.nombre || '').split('.').pop()?.toLowerCase() || 'file';
            const iconMap = {
                pdf: 'picture_as_pdf',
                png: 'image',
                jpg: 'image',
                jpeg: 'image',
                doc: 'description',
                docx: 'description',
                xls: 'table',
                xlsx: 'table',
                dwg: 'architecture',
            };
            const icon = iconMap[ext] || 'insert_drive_file';

            return `
            <div class="bg-white dark:bg-base-900 rounded-2xl shadow-card dark:shadow-card-dark border border-base-200 dark:border-base-800 p-5 flex flex-col hover:shadow-soft dark:hover:shadow-soft-dark transition-all duration-300 group">
                <div class="flex items-start justify-between mb-3">
                    <div class="w-12 h-12 bg-primary-50 dark:bg-primary-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                        <span class="material-symbols-outlined text-3xl text-primary-600 dark:text-primary-400">${icon}</span>
                    </div>
                    <div class="relative">
                        <button class="w-8 h-8 rounded-full hover:bg-base-100 dark:hover:bg-base-800 flex items-center justify-center text-base-500 transition-colors file-actions-trigger" data-id="${sanitizeHTML(item.id)}">
                            <span class="material-symbols-outlined">more_vert</span>
                        </button>
                        <div class="file-actions-menu absolute right-0 top-10 w-36 bg-white dark:bg-base-900 rounded-xl shadow-soft dark:shadow-soft-dark border border-base-200 dark:border-base-800 py-1 z-20 hidden" data-id="${sanitizeHTML(item.id)}">
                            <button class="w-full flex items-center gap-2 px-4 py-2 text-sm text-base-700 dark:text-base-300 hover:bg-base-50 dark:hover:bg-base-800 transition-colors preview-action" data-id="${sanitizeHTML(item.id)}">
                                <span class="material-symbols-outlined text-lg">visibility</span> Ver
                            </button>
                            <button class="w-full flex items-center gap-2 px-4 py-2 text-sm text-base-700 dark:text-base-300 hover:bg-base-50 dark:hover:bg-base-800 transition-colors download-action" data-id="${sanitizeHTML(item.id)}">
                                <span class="material-symbols-outlined text-lg">download</span> Descargar
                            </button>
                            <button class="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors delete-action" data-id="${sanitizeHTML(item.id)}">
                                <span class="material-symbols-outlined text-lg">delete</span> Borrar
                            </button>
                        </div>
                    </div>
                </div>
                <h3 class="font-semibold text-base-900 dark:text-white truncate mb-1">${sanitizeHTML(item.nombre)}</h3>
                <p class="text-xs text-base-500 mb-3">${sanitizeHTML(item.fecha)} · ${sanitizeHTML(item.proyecto_id || '')}</p>
            </div>`;
        }).join('');

        const html = `
        <div class="space-y-6">
            <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 class="text-2xl font-bold text-base-900 dark:text-white tracking-tight">${sanitizeHTML(cfg.title)}</h1>
                    ${cfg.subtitle ? `<p class="text-base-500 text-sm mt-1">${sanitizeHTML(cfg.subtitle)}</p>` : ''}
                </div>
                ${cfg.showAddButton ? `
                <button data-action="${cfg.addButtonAction}" class="btn btn-primary">
                    <span class="material-symbols-outlined">add</span> Subir archivo
                </button>` : ''}
            </div>

            ${this.items.length > 0 ? `
            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                ${cards}
            </div>` : `<p class="text-base-500">${sanitizeHTML(cfg.emptyMessage)}</p>`}
        </div>`;

        return sanitizeHTML(html);
    }
}