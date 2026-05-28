import { BaseController } from './BaseController.js';

export class TareaController extends BaseController {
    init() {
        // Placeholder
        this.eventBus.publish('toast', { message: 'Módulo en desarrollo', type: 'info' });
        window.location.hash = '#/dashboard';
    }
}