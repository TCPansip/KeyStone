export class Router {
    constructor(container) {
        this.container = container;
        this.routes = [];
        this.currentController = null;
        this.eventBus = container.get('eventBus');
    }

    setRoutes(routes) {
        this.routes = routes;
    }

    init() {
        window.addEventListener('hashchange', () => this.resolveRoute());
        if (!window.location.hash) {
            window.location.hash = '#/dashboard';
        } else {
            this.resolveRoute();
        }
    }

    async resolveRoute() {
        const hash = window.location.hash.slice(1) || '/dashboard';
        let params = {};
        let route = this.routes.find(r => {
            const paramNames = [];
            const regexStr = r.path.replace(/:([^/]+)/g, (_, name) => {
                paramNames.push(name);
                return '([^/]+)';
            });
            const regex = new RegExp(`^${regexStr}$`);
            const match = hash.match(regex);
            if (match) {
                paramNames.forEach((name, idx) => {
                    params[name] = match[idx + 1];
                });
                return true;
            }
            return false;
        });

        if (!route) {
            window.location.hash = '#/dashboard';
            return;
        }

        const authService = this.container.get('authService');
        const appState = this.container.get('appState');

        // Si la ruta no es pública y el usuario no está autenticado → login
        if (!route.public && !authService.isAuthenticated()) {
            window.location.hash = '#/login';
            return;
        }

        // Verificar permisos
        if (route.permission) {
            const permissions = appState.permissions || {};
            if (!permissions[route.permission]) {
                this.eventBus.publish('toast', {
                    message: 'No tienes permisos para acceder a este módulo',
                    type: 'error'
                });
                return;
            }
        }

        // Limpiar controlador anterior
        if (this.currentController && this.currentController.cleanup) {
            this.currentController.cleanup();
        }

        // Actualizar título de la página automáticamente
        const isDashboard = route.path === '/dashboard';
        appState.setCurrentPage(route.title || 'KeyStone', isDashboard);

        // Instanciar y ejecutar el controlador
        const ControllerClass = route.controller;
        this.currentController = new ControllerClass(this.container, params);
        await this.currentController.init();
    }
}