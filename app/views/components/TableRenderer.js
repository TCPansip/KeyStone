export class TableRenderer {
    static renderHeaderCell(label, key, sortConfig, align = 'left') {
        const isActive = sortConfig.key === key;
        const icon = isActive ? (sortConfig.direction === 'asc' ? 'arrow_upward' : 'arrow_downward') : 'swap_vert';
        return `
        <th class="px-6 py-5 text-sm font-extrabold text-blue-950 dark:text-blue-100 cursor-pointer hover:bg-blue-100/50 dark:hover:bg-blue-800/50 select-none text-${align}" data-action="sort-table" data-key="${key}">
            <div class="flex items-center gap-2 ${align === 'right' ? 'justify-end' : ''}">
                ${label} <span class="material-symbols-outlined text-slate-400" style="font-size:16px">${icon}</span>
            </div>
        </th>`;
    }
}