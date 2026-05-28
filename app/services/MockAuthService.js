import { IAuthService } from '../interfaces/IAuthService.js';

export class MockAuthService extends IAuthService {
    constructor() {
        super();
        this.user = null;
    }

    login(credentials) {
        // Mock: always succeeds with the chosen role
        this.user = { name: 'Usuario Demo', role: credentials.role };
        return true;
    }

    logout() { this.user = null; }
    isAuthenticated() { return !!this.user; }
    getUser() { return this.user; }
}