import { BaseController } from '../BaseController.js';
import { DashboardArquitectoView } from '../../views/dashboard/DashboardArquitectoView.js';

export class DashboardArquitectoController extends BaseController {
    init() {
        const view = new DashboardArquitectoView();
        view.render();
    }
}