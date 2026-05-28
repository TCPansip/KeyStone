export class SidebarController {
  /**
   * @param {object} options
   * @param {Function} onNavigate - Callback cuando se selecciona una ruta
   */
  constructor(options = {}) {
    this.onNavigate = options.onNavigate || (() => {});
  }

  init() {
    this._setupToggle();
    this._setupNavigationItems();
  }

  _setupToggle() {
    const drawer = document.getElementById('nav-drawer');
    const menuToggle = document.getElementById('menu-toggle');
    if (menuToggle && drawer) {
      menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        if (drawer.open) {
          drawer.open = false;
        } else {
          drawer.show();
        }
      });
    }
  }

  _setupNavigationItems() {
    const drawer = document.getElementById('nav-drawer');
    if (!drawer) return;

    drawer.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', () => {
        const route = item.dataset.route;
        if (route) {
          this.onNavigate(route);
          if (drawer) drawer.open = false;
        }
      });
    });
  }
}