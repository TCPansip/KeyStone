import { bootstrap } from './bootstrap.js';
import { initGlobalEvents } from './events/GlobalEvents.js';

// Capturar errores globales de promesas no manejadas
window.addEventListener('unhandledrejection', event => {
    console.error('Unhandled promise rejection:', event.reason);
    // Mostrar toast genérico (si el eventBus ya está disponible)
    const container = window.__appContainer;
    if (container) {
        const eventBus = container.get('eventBus');
        eventBus.publish('toast', { message: 'Ha ocurrido un error inesperado', type: 'error' });
    }
});

const container = bootstrap();
// Guardar referencia global para el manejador de errores
window.__appContainer = container;

initGlobalEvents(container);

const router = container.get('router');
router.init();