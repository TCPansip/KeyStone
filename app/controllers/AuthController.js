import { BaseController } from './BaseController.js';
import { AuthView } from '../views/AuthView.js';

export class AuthController extends BaseController {
    init() {
        const view = new AuthView();
        view.render();
        this.bindEvents();
    }

    bindEvents() {
        const form = document.getElementById('login-form');
        if (!form) return;
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const roleSelect = document.getElementById('role-select');
            const role = roleSelect.value;
            const success = this.authService.login({ role });
            if (success) {
                this.eventBus.publish('toast', { message: `Has iniciado sesión como ${role}`, type: 'success' });
                window.location.hash = '#/dashboard';
            }
        });
    }
}