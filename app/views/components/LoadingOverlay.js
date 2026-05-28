/**
 * Overlay de carga global.
 * Uso: LoadingOverlay.show() / LoadingOverlay.hide()
 */
export const LoadingOverlay = {
    _element: null,

    _create() {
        const div = document.createElement('div');
        div.id = 'loading-overlay';
        div.className = 'fixed inset-0 z-[100] flex items-center justify-center bg-base-900/40 dark:bg-base-950/60 backdrop-blur-sm hidden';
        div.innerHTML = `
            <div class="bg-white dark:bg-base-900 rounded-2xl p-6 shadow-2xl flex flex-col items-center gap-3">
                <div class="animate-spin rounded-full h-10 w-10 border-4 border-primary-600 border-t-transparent"></div>
                <p class="text-sm font-medium text-base-700 dark:text-base-300">Cargando...</p>
            </div>`;
        document.body.appendChild(div);
        this._element = div;
    },

    show() {
        if (!this._element) this._create();
        this._element.classList.remove('hidden');
    },

    hide() {
        if (this._element) {
            this._element.classList.add('hidden');
        }
    }
};