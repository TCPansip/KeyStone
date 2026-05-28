import { BaseController } from '../BaseController.js';
import { DashboardAdminController } from './DashboardAdminController.js';
import { DashboardGerenteController } from './DashboardGerenteController.js';
import { DashboardArquitectoController } from './DashboardArquitectoController.js';
import { DashboardCapatazController } from './DashboardCapatazController.js';

export class DashboardRouterController extends BaseController {
  /**
   * @param {Container} container
   */
  constructor(container) {
    super(container);
    this.realController = null;
  }

  init() {
    const role = this.authService.getCurrentUser()?.role;

    switch (role) {
      case 'admin':
        this.realController = new DashboardAdminController(this.container);
        break;
      case 'gerente':
        this.realController = new DashboardGerenteController(this.container);
        break;
      case 'arquitecto':
        this.realController = new DashboardArquitectoController(this.container);
        break;
      case 'capataz':
        this.realController = new DashboardCapatazController(this.container);
        break;
      default:
        // Si no hay sesión, redirigir al login
        window.location.hash = '#/login';
        return;
    }

    this.realController.init();
  }

  cleanup() {
    if (this.realController && typeof this.realController.cleanup === 'function') {
      this.realController.cleanup();
    }
  }
}