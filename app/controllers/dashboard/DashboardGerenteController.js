import { BaseController } from '../BaseController.js';
import { DashboardGerenteView } from '../../views/dashboard/DashboardGerenteView.js';

export class DashboardGerenteController extends BaseController {
    init() {
        const view = new DashboardGerenteView();
        view.render();
    }
}