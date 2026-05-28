import { ToastView } from '../views/components/ToastView.js';

export function initGlobalEvents(container) {
    const eventBus = container.get('eventBus');
    const appState = container.get('appState');
    const authService = container.get('authService');

    const closeUserMenu = () => {
        const menu = document.getElementById('user-menu-dropdown');
        if (menu) menu.classList.add('hidden');
    };

    document.addEventListener('click', (e) => {
        const userMenu = document.getElementById('user-menu-dropdown');
        const userMenuBtn = document.querySelector('[data-action="toggle-usermenu"]');
        if (userMenu && !userMenu.classList.contains('hidden')) {
            if (!userMenu.contains(e.target) && !userMenuBtn.contains(e.target)) {
                userMenu.classList.add('hidden');
            }
        }

        const actionTarget = e.target.closest('[data-action]');
        if (actionTarget) {
            const action = actionTarget.dataset.action;

            switch (action) {
                case 'toggle-sidebar': {
                    const sidebar = document.getElementById('sidebar');
                    const overlay = document.getElementById('sidebar-overlay');
                    const main = document.getElementById('main-content');
                    if (!sidebar || !overlay || !main) break;

                    const isMobile = window.innerWidth < 1024;
                    if (isMobile) {
                        sidebar.classList.toggle('-translate-x-full');
                        overlay.classList.toggle('hidden');
                    } else {
                        const isHidden = sidebar.style.transform === 'translateX(-100%)';
                        if (isHidden) {
                            sidebar.style.transform = '';
                            main.classList.add('lg:ml-64');
                        } else {
                            sidebar.style.transform = 'translateX(-100%)';
                            main.classList.remove('lg:ml-64');
                        }
                        overlay.style.display = 'none';
                        overlay.classList.add('hidden');
                    }
                    break;
                }

                case 'toggle-usermenu': {
                    const menu = document.getElementById('user-menu-dropdown');
                    if (menu) menu.classList.toggle('hidden');
                    break;
                }

                case 'toggle-theme': {
                    appState.toggleTheme();
                    eventBus.publish('toast', {
                        message: `Modo ${appState.theme === 'dark' ? 'oscuro' : 'claro'} activado`,
                        type: 'info'
                    });
                    break;
                }

                case 'logout': {
                    authService.logout();
                    window.location.hash = '#/login';
                    eventBus.publish('toast', { message: 'Sesión cerrada', type: 'success' });
                    break;
                }

                case 'show-info-toast': {
                    eventBus.publish('toast', { message: 'Funcionalidad en desarrollo', type: 'info' });
                    break;
                }

                default: break;
            }
        }

        const routeBtn = e.target.closest('[data-route]');
        if (routeBtn) {
            const route = routeBtn.dataset.route;
            window.location.hash = `#/${route}`;
            if (window.innerWidth < 1024) {
                const sidebar = document.getElementById('sidebar');
                const overlay = document.getElementById('sidebar-overlay');
                if (sidebar && overlay) {
                    sidebar.classList.add('-translate-x-full');
                    overlay.classList.add('hidden');
                }
            }
            closeUserMenu();
        }
    });

    window.addEventListener('resize', () => {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('sidebar-overlay');
        const main = document.getElementById('main-content');
        if (!sidebar || !overlay || !main) return;

        if (window.innerWidth >= 1024) {
            sidebar.style.transform = '';
            sidebar.classList.remove('-translate-x-full');
            main.classList.add('lg:ml-64');
            overlay.style.display = 'none';
            overlay.classList.add('hidden');
        } else {
            if (sidebar.classList.contains('-translate-x-full')) {
                overlay.classList.add('hidden');
            } else {
                overlay.classList.remove('hidden');
            }
            overlay.style.display = '';
        }
    });

    eventBus.subscribe('toast', ({ message, type }) => {
        ToastView.show(message, type);
    });
}