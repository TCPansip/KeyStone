import { BaseController } from '../BaseController.js';
import { DashboardCapatazView } from '../../views/dashboard/DashboardCapatazView.js';

export class DashboardCapatazController extends BaseController {
    init() {
        const view = new DashboardCapatazView();
        view.render();
    }
}