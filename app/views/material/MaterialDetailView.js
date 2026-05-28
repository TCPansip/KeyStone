import { formatCurrency } from '../../utils/format.js';

export class MaterialDetailView {
    constructor(material) {
        this.material = material;
    }

    render() {
        const fields = Object.entries(this.material).map(([key, value]) => `
            <div class="flex flex-col border-b border-slate-100 dark:border-slate-800 pb-3 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-800/50 p-2 rounded-lg transition-colors cursor-default">
                <span class="text-[11px] font-extrabold text-slate-400 uppercase tracking-widest mb-1">${key.replace(/_/g, ' ')}</span>
                <span class="text-base font-bold text-slate-800 dark:text-slate-100">${typeof value === 'number' && key === 'coste' ? formatCurrency(value) : value}</span>
            </div>
        `).join('');
        return `<div class="space-y-1">${fields}</div>`;
    }
}