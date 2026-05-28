export class FormBuilder {
    constructor(schema) {
        this.schema = schema;
    }

    render() {
        return `<div class="space-y-4">` + this.schema.fields.map(field => {
            if (field.type === 'select') {
                return `
                <div class="flex flex-col gap-1.5">
                    <label class="text-sm font-medium text-base-700 dark:text-base-300">${field.label}</label>
                    <div class="relative">
                        <select name="${field.name}" class="appearance-none w-full px-3 py-2.5 pr-10 bg-base-100 dark:bg-base-800 border border-base-200 dark:border-base-700 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none text-sm font-medium cursor-pointer transition-colors">
                            ${field.options.map(opt => `<option value="${opt.value}">${opt.label}</option>`).join('')}
                        </select>
                        <span class="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-base-400 pointer-events-none">expand_more</span>
                    </div>
                </div>`;
            }
            return `
            <div class="flex flex-col gap-1.5">
                <label class="text-sm font-medium text-base-700 dark:text-base-300">${field.label}</label>
                <input type="${field.type}" name="${field.name}" placeholder="${field.placeholder || 'Ingresar ' + field.label.toLowerCase()}" class="px-3 py-2.5 bg-base-100 dark:bg-base-800 border border-base-200 dark:border-base-700 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none text-sm transition-colors">
            </div>`;
        }).join('') + `</div>`;
    }
}