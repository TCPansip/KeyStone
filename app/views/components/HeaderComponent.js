export function renderHeader(user, theme, currentPage) {
    const header = document.getElementById('top-header');
    if (!header) return;

    const userName = user ? user.name : 'Usuario Demo';
    const userRole = user ? user.role : 'Visitante';
    const initial = userName.charAt(0);
    const isDashboard = currentPage.isDashboard;
    const title = currentPage.title || 'KeyStone';

    header.innerHTML = `
        <div class="flex items-center gap-3">
            ${isDashboard ? `
                <button data-action="toggle-sidebar" class="p-2 rounded-lg text-base-500 hover:bg-base-100 dark:hover:bg-base-800 transition-colors active:scale-95">
                    <span class="material-symbols-outlined">menu</span>
                </button>
            ` : `
                <button onclick="window.history.back()" class="p-2 rounded-lg text-base-500 hover:bg-base-100 dark:hover:bg-base-800 transition-colors active:scale-95">
                    <span class="material-symbols-outlined">arrow_back</span>
                </button>
            `}
            <h1 class="text-lg font-semibold text-base-900 dark:text-white truncate">${title}</h1>
        </div>

        <div class="flex items-center gap-4">
            <!-- Menú de usuario -->
            <div class="relative">
                <button data-action="toggle-usermenu" class="flex items-center gap-2 hover:bg-base-100 dark:hover:bg-base-800 p-1.5 pr-3 rounded-full border border-transparent hover:border-base-200 dark:hover:border-base-700 transition-all active:scale-95">
                    <div class="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-white text-sm font-bold shadow-sm">${initial}</div>
                    <div class="hidden sm:block text-left">
                        <p class="text-sm font-medium leading-tight text-base-900 dark:text-white">${userName}</p>
                        <p class="text-[11px] text-base-500 dark:text-base-400 uppercase tracking-wide">${userRole}</p>
                    </div>
                    <span class="material-symbols-outlined text-base-400 hidden sm:block" style="font-size:18px">expand_more</span>
                </button>

                <div id="user-menu-dropdown" class="absolute right-0 top-12 w-64 bg-white dark:bg-base-900 rounded-xl shadow-soft dark:shadow-soft-dark border border-base-200 dark:border-base-800 py-2 z-50 hidden flex flex-col gap-1">
                    <!-- Info móvil -->
                    <div class="px-4 py-2 border-b border-base-100 dark:border-base-800 sm:hidden">
                        <p class="text-sm font-medium text-base-900 dark:text-white">${userName}</p>
                        <p class="text-xs text-base-500">${userRole}</p>
                    </div>
                    <!-- Notificaciones -->
                    <div class="relative">
                        <button id="notifications-btn" class="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-base-700 dark:text-base-300 hover:bg-base-50 dark:hover:bg-base-800 transition-colors font-medium">
                            <span class="material-symbols-outlined text-primary-600 dark:text-primary-400">notifications</span>
                            Notificaciones
                            <span class="ml-auto w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">3</span>
                        </button>
                        <!-- Dropdown de notificaciones -->
                        <div id="notifications-dropdown" class="absolute right-full top-0 mr-2 w-64 bg-white dark:bg-base-900 rounded-xl shadow-soft dark:shadow-soft-dark border border-base-200 dark:border-base-800 p-2 z-50 hidden">
                            <p class="text-xs font-semibold text-base-500 uppercase tracking-wider px-3 py-2">Notificaciones</p>
                            <div class="divide-y divide-base-100 dark:divide-base-800 max-h-48 overflow-y-auto">
                                <div class="px-3 py-2 hover:bg-base-50 dark:hover:bg-base-800 rounded-lg cursor-pointer">
                                    <p class="text-sm font-medium text-base-900 dark:text-white">Nueva tarea asignada</p>
                                    <p class="text-xs text-base-500">Hace 5 min</p>
                                </div>
                                <div class="px-3 py-2 hover:bg-base-50 dark:hover:bg-base-800 rounded-lg cursor-pointer">
                                    <p class="text-sm font-medium text-base-900 dark:text-white">Presupuesto aprobado</p>
                                    <p class="text-xs text-base-500">Ayer</p>
                                </div>
                                <div class="px-3 py-2 hover:bg-base-50 dark:hover:bg-base-800 rounded-lg cursor-pointer">
                                    <p class="text-sm font-medium text-base-900 dark:text-white">Material recibido en obra</p>
                                    <p class="text-xs text-base-500">Hace 2 días</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <!-- Mensajes -->
                    <div class="relative">
                        <button id="messages-btn" class="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-base-700 dark:text-base-300 hover:bg-base-50 dark:hover:bg-base-800 transition-colors font-medium">
                            <span class="material-symbols-outlined text-primary-600 dark:text-primary-400">mail</span>
                            Mensajes
                            <span class="ml-auto w-5 h-5 bg-blue-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">5</span>
                        </button>
                    </div>
                    <!-- Tema -->
                    <button data-action="toggle-theme" class="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-base-700 dark:text-base-300 hover:bg-base-50 dark:hover:bg-base-800 transition-colors font-medium">
                        <span class="material-symbols-outlined text-primary-600 dark:text-primary-400">${theme === 'dark' ? 'light_mode' : 'dark_mode'}</span>
                        Modo ${theme === 'dark' ? 'Claro' : 'Oscuro'}
                    </button>
                    <!-- Cerrar sesión -->
                    <button data-action="logout" class="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors font-medium">
                        <span class="material-symbols-outlined">logout</span>
                        Cerrar Sesión
                    </button>
                </div>
            </div>
        </div>
    `;

    // Eventos para abrir submenús
    setTimeout(() => {
        const notifBtn = document.getElementById('notifications-btn');
        const notifDropdown = document.getElementById('notifications-dropdown');
        if (notifBtn && notifDropdown) {
            notifBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                notifDropdown.classList.toggle('hidden');
            });
            document.addEventListener('click', () => {
                notifDropdown.classList.add('hidden');
            });
        }
    }, 100);
}