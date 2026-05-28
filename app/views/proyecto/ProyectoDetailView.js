export class ProyectoDetailView {
    constructor(project) {
        this.project = project;
    }

    render() {
        const fields = Object.entries(this.project).map(([key, value]) => `
            <div class="flex flex-col border-b border-slate-100 dark:border-slate-800 pb-3 last:border-0">
                <span class="text-xs font-bold uppercase text-slate-400">${key.replace(/_/g, ' ')}</span>
                <span class="text-base">${value}</span>
            </div>
        `).join('');
        return `<div class="bg-white dark:bg-slate-900 p-6 rounded-xl">${fields}</div>`;
    }
}