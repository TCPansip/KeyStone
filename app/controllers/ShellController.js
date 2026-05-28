import { ShellView } from '../views/ShellView.js';
import { routes } from '../router/routes.js';
import { Router } from '../core/Router.js';

export class ShellController {
  constructor(container) {
    this.container = container;
    this.authService = container.resolve('authService');
    this.permissionService = container.resolve('permissionService');
    this.eventBus = container.resolve('eventBus');
    this.view = new ShellView();
    this.router = new Router(container, routes);
    this.currentController = null;
  }

  init() {
    try {
      const user = this.authService.getCurrentUser();
      if (!user) {
        window.location.hash = '#/login';
        return;
      }

      const menuItems = this._buildMenu(user);
      const isDark = this.view.getSavedTheme();
      this.view.setTheme(isDark);
      this.view.renderShell(user, menuItems);

      // Esperar a que los componentes custom estén definidos
      setTimeout(() => this._setupEvents(), 0);

      const initialHash = window.location.hash.slice(1) || '/dashboard';
      this.router.handleRoute(initialHash);

      window.addEventListener('hashchange', () => {
        const newHash = window.location.hash.slice(1) || '/dashboard';
        this.router.handleRoute(newHash);
      });
    } catch (error) {
      console.error('Error al inicializar el shell:', error);
      document.getElementById('app').innerHTML = `
        <div style="padding:48px;text-align:center;">
          <h2>Error al cargar la aplicación</h2>
          <p>${error.message}</p>
          <md-filled-button onclick="localStorage.clear(); location.reload();">Reiniciar sesión</md-filled-button>
        </div>`;
    }
  }

  _buildMenu(user) {
    const allItems = [
      { label: 'Dashboard',        route: '/dashboard',      icon: 'fa-chart-pie',           resource: 'dashboard',     perm: 'read' },
      { label: 'Proyectos',        route: '/proyectos',       icon: 'fa-diagram-project',     resource: 'proyectos',     perm: 'read' },
      { label: 'Clientes',         route: '/clientes',        icon: 'fa-users',               resource: 'clientes',      perm: 'read' },
      { label: 'Inventario',       route: '/materiales',      icon: 'fa-boxes-stacked',       resource: 'inventario',    perm: 'read' },
      { label: 'Almacén',          route: '/almacen',         icon: 'fa-warehouse',           resource: 'almacen',       perm: 'read' },
      { label: 'Material en obra', route: '/material_obra',   icon: 'fa-hard-hat',            resource: 'material_obra', perm: 'read' },
      { label: 'Requisiciones',    route: '/requisiciones',   icon: 'fa-truck-fast',          resource: 'requisiciones', perm: 'read' },
      { label: 'Presupuestos',     route: '/presupuestos',    icon: 'fa-file-invoice-dollar', resource: 'presupuestos',  perm: 'read' },
      { label: 'Facturas',         route: '/facturas',        icon: 'fa-file-invoice',        resource: 'facturas',      perm: 'read' },
      { label: 'Gastos',           route: '/gastos',          icon: 'fa-receipt',             resource: 'gastos',        perm: 'read' },
      { label: 'Beneficios',       route: '/beneficios',      icon: 'fa-chart-line',          resource: 'beneficios',    perm: 'read' },
      { label: 'Alertas',          route: '/alertas',         icon: 'fa-bell',                resource: 'alertas',       perm: 'read' },
      { label: 'Mensajes',         route: '/mensajes',        icon: 'fa-envelope',            resource: 'mensajes',      perm: 'read' }
    ];

    return allItems.filter(item => {
      if (user.role === 'admin') return true;
      return this.permissionService.can(user.role, item.perm, item.resource);
    });
  }

  _setupEvents() {
    // ---- Menú lateral ----
    const drawer = document.getElementById('nav-drawer');
    const menuToggle = document.getElementById('menu-toggle');
    if (menuToggle && drawer) {
      menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        // Alternar apertura usando la propiedad open
        drawer.open = !drawer.open;
      });
    }

    // Navegación desde los ítems del drawer
    document.querySelectorAll('#nav-drawer .nav-item').forEach(item => {
      item.addEventListener('click', () => {
        const route = item.dataset.route;
        if (route) {
          window.location.hash = route;
          if (drawer) drawer.open = false;
        }
      });
    });

    // ---- Menú de usuario ----
    const userMenuBtn = document.getElementById('user-menu-btn');
    const userMenu = document.getElementById('user-menu');
    if (userMenuBtn && userMenu) {
      userMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (userMenu.open) {
          userMenu.open = false;
        } else {
          userMenu.show();
        }
      });
    }

    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', (e) => {
      if (userMenu && userMenu.open && !e.target.closest('#user-menu') && !e.target.closest('#user-menu-btn')) {
        userMenu.open = false;
      }
    });

    // Cambio de tema
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        const isDark = !document.documentElement.classList.contains('dark');
        this.view.setTheme(isDark);
        if (userMenu) userMenu.open = false;
      });
    }

    // Cerrar sesión
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        this.authService.logout();
        window.location.hash = '#/login';
        window.location.reload();
      });
    }
  }
}