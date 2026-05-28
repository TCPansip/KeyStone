import { Container } from './core/Container.js';
import { SupabaseAuthService } from './services/SupabaseAuthService.js';
import { createDataService } from './services/DataServiceFactory.js';
import { PermissionService } from './services/PermissionService.js';
import { Router } from './core/Router.js';
import { EventBus } from './core/EventBus.js';
import { AppState } from './state/AppState.js';
import { LoadingService } from './services/LoadingService.js';
import { routes } from './router/routes.js';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config/supabase.js';

export function bootstrap() {
    const appState = new AppState();
    document.documentElement.classList.toggle('dark', appState.theme === 'dark');

    const container = new Container();
    container.register('appState', () => appState);

    container.register('authService', (c) => {
        const auth = new SupabaseAuthService(SUPABASE_URL, SUPABASE_ANON_KEY);
        const origLogin = auth.login.bind(auth);
        const origLogout = auth.logout.bind(auth);
        auth.login = async (credentials) => {
            const result = await origLogin(credentials);
            // Después de un login exitoso, el usuario ya tiene el rol cargado
            c.get('appState').setUser(auth.getUser());
            return result;
        };
        auth.logout = async () => {
            await origLogout();
            c.get('appState').setUser(null);
        };
        return auth;
    });

    container.register('dataService', () => createDataService());
    container.register('loadingService', () => new LoadingService());
    container.register('permissionService', (c) => new PermissionService(c.get('authService')));
    container.register('eventBus', () => new EventBus());
    container.register('router', (c) => new Router(c));

    const router = container.get('router');
    router.setRoutes(routes);

    return container;
}