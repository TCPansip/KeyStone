export class TareaDetailView {
    constructor(tarea) {
        this.tarea = tarea;
    }

    render() {
        const fields = Object.entries(this.tarea).map(([key, value]) => `
            <div class="flex flex-col border-b border-slate-100 dark:border-slate-800 pb-3 last:border-0">
                <span class="text-xs font-bold uppercase text-slate-400">${key.replace(/_/g, ' ')}</span>
                <span class="text-base">${value}</span>
            </div>
        `).join('');
        return `<div class="space-y-1">${fields}</div>`;
    }
}