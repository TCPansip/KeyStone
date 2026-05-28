export class DependentSelectManager {
    constructor({ parentSelector, childSelector, fetchOptions, initialParentValue, initialChildValue }) {
        this.parentEl = document.querySelector(parentSelector);
        this.childEl = document.querySelector(childSelector);
        if (!this.parentEl || !this.childEl) return;
        this.fetchOptions = fetchOptions;
        this.initialChildValue = initialChildValue;
        this.init();
    }

    async init() {
        this.parentEl.addEventListener('change', () => this.updateChild());
        if (this.parentEl.value) {
            await this.updateChild();
        }
    }

    async updateChild() {
        const parentValue = this.parentEl.value;
        if (!parentValue) {
            this.childEl.innerHTML = '<option value="">Seleccione...</option>';
            return;
        }
        const options = await this.fetchOptions(parentValue);
        this.childEl.innerHTML = options.map(opt => `<option value="${opt.value}">${opt.label}</option>`).join('');
        if (this.initialChildValue && options.some(o => o.value === this.initialChildValue)) {
            this.childEl.value = this.initialChildValue;
        }
    }
}