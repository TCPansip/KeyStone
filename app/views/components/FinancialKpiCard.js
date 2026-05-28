import { sanitizeHTML } from '../../utils/sanitize.js';

/**
 * Componente reutilizable para mostrar una tarjeta KPI financiera.
 * @param {Object} kpi - { label, value, icon, bgClass, textClass }
 * @returns {string} HTML de la tarjeta
 */
export function FinancialKpiCard(kpi) {
    return `
    <div class="${kpi.bgClass} p-4 rounded-2xl flex flex-col items-center text-center shadow-sm">
        <span class="material-symbols-outlined text-3xl ${kpi.textClass} mb-2">${kpi.icon}</span>
        <p class="text-xs font-semibold text-base-500 uppercase tracking-wider">${sanitizeHTML(kpi.label)}</p>
        <p class="text-xl font-bold ${kpi.textClass} mt-1">${sanitizeHTML(kpi.value)}</p>
    </div>`;
}