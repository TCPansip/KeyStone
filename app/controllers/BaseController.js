export class BaseController {
    constructor(container) {
        this.container = container;
        this.eventBus = container.get('eventBus');
        this.dataService = container.get('dataService');
        this.authService = container.get('authService');
    }

    init() {
        // Override in subclasses
    }

    cleanup() {
        // Override to remove event listeners
    }
}