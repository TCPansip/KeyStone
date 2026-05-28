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

        if (!route.public && !authService.isAuthenticated()) {
            window.location.hash = '#/login';
            return;
        }

        // Protección: usar un objeto vacío si permissions no está definido
        const permissions = appState.permissions || {};
        if (route.permission && !permissions[route.permission]) {
            this.eventBus.publish('toast', {
                message: 'No tienes permisos para acceder a este módulo',
                type: 'error'
            });
            return;
        }

        if (this.currentController && this.currentController.cleanup) {
            this.currentController.cleanup();
        }

        const isDashboard = route.path === '/dashboard';
        appState.setCurrentPage(route.title || 'KeyStone', isDashboard);

        const ControllerClass = route.controller;
        this.currentController = new ControllerClass(this.container, params);
        await this.currentController.init();
    }
}