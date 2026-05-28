import { BaseView } from './BaseView.js';

export class ShellView extends BaseView {
  constructor() {
    super('app');
  }

  /**
   * Renderiza el shell completo (topbar, sidebar, overlay, área de contenido).
   * @param {object} user
   * @param {Array} menuItems - [{ label, route, icon }]
   */
  renderShell(user, menuItems) {
    // Construir el HTML de los ítems del menú lateral
    const menuHTML = menuItems.map(item => `
      <mwc-list-item graphic="icon" data-route="${item.route}">
        <mwc-icon slot="graphic">${item.icon.replace('fa-', '')}</mwc-icon>
        ${item.label}
      </mwc-list-item>
    `).join('');

    this.render(`
      <div class="layout" id="layout">
        <!-- Sidebar -->
        <aside class="sidebar" id="sidebar" role="navigation" aria-label="Navegación principal">
          <div class="brand">
            <mwc-icon>construction</mwc-icon>
            <div>
              <h1>KeyStone</h1>
              <small>ERP · TCPansip</small>
            </div>
          </div>
          <nav aria-label="Menú principal">
            <mwc-list>
              ${menuHTML}
            </mwc-list>
          </nav>
          <div class="meta">
            <div><strong>Usuario:</strong> <span id="sidebarUser">${user.nombre}</span></div>
            <div class="muted"><strong>Rol:</strong> <span id="sidebarRole">${user.role}</span></div>
          </div>
        </aside>

        <!-- Overlay (móvil) -->
        <div id="overlay" class="overlay" aria-hidden="true"></div>

        <!-- Topbar -->
        <header class="topbar" role="banner">
          <div class="top-left">
            <mwc-icon-button icon="menu" id="menuToggle" aria-label="Abrir menú"></mwc-icon-button>
            <div class="page-title" id="pageTitle">Dashboard</div>
          </div>
          <div class="top-right">
            <div class="user-btn" id="userBtn" aria-haspopup="true" aria-expanded="false" tabindex="0">
              <mwc-icon-button icon="account_circle" aria-label="Usuario"></mwc-icon-button>
              <div class="user-info-text">
                <div style="font-weight:600;font-size:13px">${user.nombre}</div>
                <div class="muted" style="font-size:12px">${user.email || ''}</div>
              </div>
            </div>
            <!-- Menú de usuario -->
            <div class="user-menu" id="userMenu" role="menu" aria-hidden="true">
              <div class="item">
                <mwc-icon>badge</mwc-icon>
                <div>
                  <div style="font-weight:700">${user.nombre}</div>
                  <div class="muted" style="font-size:12px">${user.email || ''}</div>
                </div>
              </div>
              <div class="item" id="roleItem">
                <div style="display:flex;gap:10px;align-items:center">
                  <mwc-icon>supervisor_account</mwc-icon>
                  <div>
                    <div style="font-weight:600">Rol</div>
                    <div class="muted" id="userRoleSmall">${user.role}</div>
                  </div>
                </div>
              </div>
              <div class="theme-row">
                <div style="display:flex;align-items:center;gap:10px">
                  <mwc-icon>dark_mode</mwc-icon>
                  <span>Alternar tema</span>
                </div>
                <mwc-button id="themeToggle" outlined dense>Modo oscuro</mwc-button>
              </div>
              <div class="item" id="logoutBtn">
                <mwc-icon>logout</mwc-icon>
                <span>Cerrar sesión</span>
              </div>
            </div>
          </div>
        </header>

        <!-- Contenido principal -->
        <main id="main-content" class="content-area"></main>
      </div>
    `);
  }

  setTheme(isDark) {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('keystone_theme', isDark ? 'dark' : 'light');
  }

  getSavedTheme() {
    return localStorage.getItem('keystone_theme') === 'dark';
  }
}