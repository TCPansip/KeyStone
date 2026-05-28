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
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('email-input');
            const passwordInput = document.getElementById('password-input');
            if (!emailInput || !passwordInput) {
                this.eventBus.publish('toast', { message: 'Campos no encontrados', type: 'error' });
                return;
            }
            const email = emailInput.value.trim();
            const password = passwordInput.value.trim();
            if (!email || !password) {
                this.eventBus.publish('toast', { message: 'Email y contraseña requeridos', type: 'error' });
                return;
            }
            try {
                const success = await this.authService.login({ email, password });
                if (success) {
                    this.eventBus.publish('toast', { message: 'Has iniciado sesión correctamente', type: 'success' });
                    window.location.hash = '#/dashboard';
                }
            } catch (error) {
                this.eventBus.publish('toast', { message: 'Error al iniciar sesión: ' + error.message, type: 'error' });
            }
        });
    }
}