import { BaseController } from './BaseController.js';
import { DashboardView } from '../views/dashboard/DashboardView.js';
import { DashboardAdminView } from '../views/dashboard/DashboardAdminView.js';
import { DashboardGerenteView } from '../views/dashboard/DashboardGerenteView.js';
import { DashboardArquitectoView } from '../views/dashboard/DashboardArquitectoView.js';
import { DashboardCapatazView } from '../views/dashboard/DashboardCapatazView.js';

const ROLE_VIEW_MAP = {
    Administrador: DashboardAdminView,
    Gerente: DashboardGerenteView,
    Arquitecto: DashboardArquitectoView,
    Capataz: DashboardCapatazView,
};

export class DashboardController extends BaseController {
    init() {
        const appState = this.container.get('appState');
        appState.setCurrentPage('Dashboard', true);
        const user = appState.user;
        const ViewClass = ROLE_VIEW_MAP[user.role] || DashboardAdminView;
        const innerView = new ViewClass();
        const view = new DashboardView(innerView, this.container);
        view.render();
    }
}