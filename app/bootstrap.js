import { Container } from './core/Container.js';
import { MockAuthService } from './services/MockAuthService.js';
import { SupabaseAuthService } from './services/SupabaseAuthService.js';
import { createDataService } from './services/DataServiceFactory.js';
import { PermissionService } from './services/PermissionService.js';
import { Router } from './core/Router.js';
import { EventBus } from './core/EventBus.js';
import { AppState } from './state/AppState.js';
import { LoadingService } from './services/LoadingService.js';
import { routes } from './router/routes.js';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config/supabase.js';

// Flag para decidir qué implementación de autenticación usar
const USE_SUPABASE_AUTH = false;   // Cambiar a true cuando se active Supabase
const USE_SUPABASE_DATA = false;   // Cambiar a true cuando se active Supabase

export function bootstrap() {
    const appState = new AppState();
    document.documentElement.classList.toggle('dark', appState.theme === 'dark');

    const container = new Container();
    container.register('appState', () => appState);

    // Servicio de autenticación
    container.register('authService', (c) => {
        if (USE_SUPABASE_AUTH) {
            const auth = new SupabaseAuthService(SUPABASE_URL, SUPABASE_ANON_KEY);
            // Sincronizar AppState tras login/logout
            const origLogin = auth.login.bind(auth);
            const origLogout = auth.logout.bind(auth);
            auth.login = async (credentials) => {
                const result = await origLogin(credentials);
                c.get('appState').setUser(auth.getUser());
                return result;
            };
            auth.logout = async () => {
                await origLogout();
                c.get('appState').setUser(null);
            };
            return auth;
        } else {
            // Mock auth (sólo para desarrollo)
            const auth = new MockAuthService();
            const origLogin = auth.login.bind(auth);
            const origLogout = auth.logout.bind(auth);
            auth.login = (credentials) => {
                const result = origLogin(credentials);
                c.get('appState').setUser(auth.getUser());
                return result;
            };
            auth.logout = () => {
                origLogout();
                c.get('appState').setUser(null);
            };
            return auth;
        }
    });

    // Servicio de datos (IndexedDB o Supabase)
    container.register('dataService', () => createDataService());

    // Servicio de carga global
    container.register('loadingService', () => new LoadingService());

    // Permisos
    container.register('permissionService', (c) => new PermissionService(c.get('authService')));
    
    // EventBus
    container.register('eventBus', () => new EventBus());

    // Router
    container.register('router', (c) => new Router(c));

    // Configurar rutas
    const router = container.get('router');
    router.setRoutes(routes);

    return container;
}