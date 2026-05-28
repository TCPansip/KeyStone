import { BaseController } from '../BaseController.js';
import { DashboardAdminView } from '../../views/dashboard/DashboardAdminView.js';

export class DashboardAdminController extends BaseController {
    init() {
        const view = new DashboardAdminView();
        view.render();
    }
}