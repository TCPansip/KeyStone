import permissionsData from '../config/permissions.json' with { type: 'json' };

export class AppState {
    constructor() {
        this._user = null;
        this._permissions = {};
        this._theme = localStorage.getItem('theme') ||
                      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        this._currentPage = { title: 'KeyStone', isDashboard: true };
        this._sidebarCollapsed = {};
        this._sidebarScrollTop = 0;
        this._listeners = [];
    }

    get user() { return this._user; }
    get permissions() { return this._permissions || {}; }
    get theme() { return this._theme; }
    get currentPage() { return this._currentPage; }
    get sidebarCollapsed() { return this._sidebarCollapsed; }
    get sidebarScrollTop() { return this._sidebarScrollTop; }

    setUser(user) {
        this._user = user;
        this._permissions = user ? this._loadPermissions(user.role) : {};
        this._notify();
    }

    setTheme(theme) {
        this._theme = theme;
        localStorage.setItem('theme', theme);
        document.documentElement.classList.toggle('dark', theme === 'dark');
        this._notify();
    }

    toggleTheme() {
        this.setTheme(this._theme === 'dark' ? 'light' : 'dark');
    }

    setCurrentPage(title, isDashboard) {
        this._currentPage = { title, isDashboard };
        this._notify();
    }

    setSidebarCollapsed(sectionId, collapsed) {
        this._sidebarCollapsed = { ...this._sidebarCollapsed, [sectionId]: collapsed };
        this._notify();
    }

    setSidebarScrollTop(scrollTop) {
        this._sidebarScrollTop = scrollTop;
        this._notify();
    }

    subscribe(listener) {
        this._listeners.push(listener);
    }

    unsubscribe(listener) {
        this._listeners = this._listeners.filter(l => l !== listener);
    }

    _notify() {
        this._listeners.forEach(l => l(this));
    }

    _loadPermissions(role) {
        // Intenta cargar los permisos del JSON externo
        const rolePermissions = permissionsData[role];
        if (rolePermissions) return rolePermissions;

        // Fallback para roles no definidos: permisos mínimos para evitar bloqueos
        console.warn(`Rol "${role}" no encontrado en permissions.json. Otorgando permisos mínimos.`);
        return {
            dashboard: true,         // al menos poder ver el dashboard
            proyectos: false,
            clientes: false,
            materiales: false,
            partes_trabajo: false,
            requisiciones: false,
            almacen: false,
            material_obra: false,
            presupuestos: false,
            facturas: false,
            gastos: false,
            trabajadores: false,
            planificacion: false,
            ejecucion: false,
            contratos: false,
            planos: false,
            galeria: false
        };
    }
}