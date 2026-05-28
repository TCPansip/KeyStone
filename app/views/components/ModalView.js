import { sanitizeHTML } from '../../utils/sanitize.js';

export class ModalView {
    show({ title, body, onDelete, onSave, readonly = false }) {
        const container = document.getElementById('modal-container');
        const sanitizedBody = sanitizeHTML(body);
        container.innerHTML = `
            <div class="fixed inset-0 z-[60] flex items-center justify-center p-4">
                <div class="fixed inset-0 bg-base-900/60 dark:bg-base-950/80 backdrop-blur-sm modal-backdrop opacity-0" data-action="close-modal"></div>
                <div class="bg-white dark:bg-base-900 w-full max-w-lg max-h-[90vh] rounded-2xl shadow-soft dark:shadow-soft-dark z-[61] modal-content scale-95 opacity-0 flex flex-col border border-base-200 dark:border-base-800 overflow-hidden">
                    <div class="flex justify-between items-center p-5 border-b border-base-100 dark:border-base-800 shrink-0">
                        <h2 class="text-lg font-semibold text-base-900 dark:text-white truncate">${sanitizeHTML(title)}</h2>
                        <button class="close-modal-btn p-1.5 rounded-lg text-base-400 hover:bg-base-100 dark:hover:bg-base-800 transition-colors">
                            <span class="material-symbols-outlined">close</span>
                        </button>
                    </div>
                    <div class="p-5 overflow-y-auto flex-1">${sanitizedBody}</div>
                    <div class="p-4 border-t border-base-100 dark:border-base-800 bg-base-50 dark:bg-base-800/50 flex flex-col sm:flex-row sm:justify-between gap-3 rounded-b-2xl shrink-0">
                        ${readonly ? `
                            <button class="cancel-btn px-5 py-2.5 text-sm font-semibold text-base-700 bg-base-100 hover:bg-base-200 dark:text-base-300 dark:bg-base-800 dark:hover:bg-base-700 rounded-full transition-all active:scale-95 border border-base-200 dark:border-base-700">
                                Cerrar
                            </button>
                        ` : `
                            <div class="flex flex-col sm:flex-row gap-2">
                                ${onDelete ? `<button class="delete-btn px-5 py-2.5 text-sm font-semibold text-red-600 bg-red-50 hover:bg-red-100 dark:text-red-400 dark:bg-red-900/20 dark:hover:bg-red-900/40 rounded-full transition-all active:scale-95 flex items-center justify-center gap-1.5 shadow-sm">
                                    <span class="material-symbols-outlined text-base">delete</span> Eliminar
                                </button>` : ''}
                            </div>
                            <div class="flex flex-col sm:flex-row gap-2 sm:gap-3">
                                <button class="cancel-btn px-5 py-2.5 text-sm font-semibold text-base-700 bg-base-100 hover:bg-base-200 dark:text-base-300 dark:bg-base-800 dark:hover:bg-base-700 rounded-full transition-all active:scale-95 border border-base-200 dark:border-base-700">Cancelar</button>
                                <button class="save-btn bg-primary-600 hover:bg-primary-700 text-white px-6 py-2.5 rounded-full text-sm font-semibold shadow-md hover:shadow-lg transition-all active:scale-95 flex items-center justify-center gap-1.5">
                                    <span class="material-symbols-outlined text-base">save</span> Guardar
                                </button>
                            </div>
                        `}
                    </div>
                </div>
            </div>`;

        const close = () => {
            const backdrop = container.querySelector('.modal-backdrop');
            const content = container.querySelector('.modal-content');
            if (backdrop) backdrop.classList.replace('opacity-100', 'opacity-0');
            if (content) {
                content.classList.replace('scale-100', 'scale-95');
                content.classList.replace('opacity-100', 'opacity-0');
            }
            setTimeout(() => { container.innerHTML = ''; }, 300);
        };

        const confirmDelete = (message, onConfirm) => {
            close();
            setTimeout(() => {
                const confirmContainer = document.getElementById('modal-container');
                confirmContainer.innerHTML = `
                    <div class="fixed inset-0 z-[60] flex items-center justify-center p-4">
                        <div class="fixed inset-0 bg-base-900/60 dark:bg-base-950/80 backdrop-blur-sm modal-backdrop opacity-0" data-action="close-modal"></div>
                        <div class="bg-white dark:bg-base-900 w-full max-w-sm rounded-2xl shadow-soft dark:shadow-soft-dark z-[61] modal-content scale-95 opacity-0 flex flex-col border border-base-200 dark:border-base-800 overflow-hidden">
                            <div class="p-6 flex flex-col items-center text-center">
                                <div class="w-14 h-14 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-full flex items-center justify-center mb-4">
                                    <span class="material-symbols-outlined icon-lg">warning</span>
                                </div>
                                <h2 class="text-lg font-semibold text-base-900 dark:text-white mb-2">¿Eliminar elemento?</h2>
                                <p class="text-sm text-base-500 dark:text-base-400 mb-6">${sanitizeHTML(message)}</p>
                                <div class="flex gap-3 w-full">
                                    <button class="cancel-confirm-btn px-5 py-2.5 text-sm font-semibold text-base-700 bg-base-100 hover:bg-base-200 dark:text-base-300 dark:bg-base-800 dark:hover:bg-base-700 rounded-full transition-all active:scale-95 border border-base-200 dark:border-base-700 flex-1">Cancelar</button>
                                    <button class="confirm-delete-btn bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-md hover:shadow-lg transition-all active:scale-95 flex-1">Sí, eliminar</button>
                                </div>
                            </div>
                        </div>
                    </div>`;

                const closeConfirm = () => {
                    const backdrop = confirmContainer.querySelector('.modal-backdrop');
                    const content = confirmContainer.querySelector('.modal-content');
                    if (backdrop) backdrop.classList.replace('opacity-100', 'opacity-0');
                    if (content) {
                        content.classList.replace('scale-100', 'scale-95');
                        content.classList.replace('opacity-100', 'opacity-0');
                    }
                    setTimeout(() => { confirmContainer.innerHTML = ''; }, 300);
                };

                setTimeout(() => {
                    const backdrop = confirmContainer.querySelector('.modal-backdrop');
                    const content = confirmContainer.querySelector('.modal-content');
                    if (backdrop) backdrop.classList.replace('opacity-0', 'opacity-100');
                    if (content) {
                        content.classList.replace('scale-95', 'scale-100');
                        content.classList.replace('opacity-0', 'opacity-100');
                    }
                }, 10);

                confirmContainer.querySelector('.cancel-confirm-btn')?.addEventListener('click', closeConfirm);
                confirmContainer.querySelector('.confirm-delete-btn')?.addEventListener('click', () => {
                    onConfirm();
                    closeConfirm();
                });
                confirmContainer.querySelector('.modal-backdrop')?.addEventListener('click', closeConfirm);
            }, 300);
        };

        setTimeout(() => {
            const backdrop = container.querySelector('.modal-backdrop');
            const content = container.querySelector('.modal-content');
            if (backdrop) backdrop.classList.replace('opacity-0', 'opacity-100');
            if (content) {
                content.classList.replace('scale-95', 'scale-100');
                content.classList.replace('opacity-0', 'opacity-100');
            }
        }, 10);

        container.querySelector('.close-modal-btn')?.addEventListener('click', close);
        container.querySelector('.cancel-btn')?.addEventListener('click', close);
        if (!readonly) {
            container.querySelector('.save-btn')?.addEventListener('click', () => {
                if (onSave) onSave();
                close();
            });
        }
        container.querySelector('.modal-backdrop')?.addEventListener('click', close);

        if (!readonly && onDelete) {
            container.querySelector('.delete-btn')?.addEventListener('click', () => {
                confirmDelete('Esta acción no se puede deshacer. Todos los datos asociados se perderán definitivamente.', onDelete);
            });
        }
    }

    close() {
        const container = document.getElementById('modal-container');
        container.innerHTML = '';
    }
}