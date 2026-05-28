export class Container {
    constructor() {
        this.services = new Map();
        this.instances = new Map();
    }

    register(name, factory) {
        this.services.set(name, factory);
    }

    get(name) {
        if (this.instances.has(name)) {
            return this.instances.get(name);
        }
        const factory = this.services.get(name);
        if (!factory) throw new Error(`Service ${name} not registered`);
        const instance = factory(this);
        this.instances.set(name, instance);
        return instance;
    }
}