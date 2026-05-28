import { formatCents } from '../../utils/format.js';
import { sanitizeHTML } from '../../utils/sanitize.js';
import { FinancialKpiCard } from '../components/FinancialKpiCard.js';

const TAB_ICONS = {
    planificacion: 'event_note',
    ejecucion: 'engineering',
    requisiciones: 'receipt_long',
    presupuestos: 'request_quote',
    facturas: 'receipt',
    gastos: 'account_balance_wallet',
    contratos: 'description',
    planos: 'map',
    galeria: 'photo_library',
};

const FINANCIAL_KPIS = [
    { key: 'presupuesto', label: 'Presupuesto', icon: 'payments', bgClass: 'bg-blue-50 dark:bg-blue-950', textClass: 'text-blue-700 dark:text-blue-300' },
    { key: 'costeActual', label: 'Coste Actual', icon: 'trending_down', bgClass: 'bg-orange-50 dark:bg-orange-950', textClass: 'text-orange-700 dark:text-orange-300' },
    { key: 'costeEsperado', label: 'Coste Esperado', icon: 'trending_up', bgClass: 'bg-amber-50 dark:bg-amber-950', textClass: 'text-amber-700 dark:text-amber-300' },
    { key: 'facturado', label: 'Facturado', icon: 'check_circle', bgClass: 'bg-emerald-50 dark:bg-emerald-950', textClass: 'text-emerald-700 dark:text-emerald-300' },
    { key: 'pendienteFacturar', label: 'Pendiente Facturar', icon: 'pending', bgClass: 'bg-red-50 dark:bg-red-950', textClass: 'text-red-700 dark:text-red-300' },
    { key: 'beneficioEsperado', label: 'Beneficio Esperado', icon: 'savings', bgClass: 'bg-purple-50 dark:bg-purple-950', textClass: 'text-purple-700 dark:text-purple-300' },
];

export class ProyectoDetailLayoutView {
    constructor(project, activeTabs = {}) {
        this.project = project;
        this.activeTabs = {
            financiera: activeTabs.financiera || 'presupuestos',
            operativa: activeTabs.operativa || 'planificacion',
            logistica: activeTabs.logistica || 'requisiciones',
            documental: activeTabs.documental || 'contratos'
        };
    }

    render() {
        const presupuesto = this.project.presupuesto || 0;
        const costeActual = this.project.coste || 0;
        const costeEsperado = Math.round(presupuesto * 0.85);
        const facturado = Math.round(presupuesto * 0.6);
        const pendienteFacturar = presupuesto - facturado;
        const beneficioEsperado = presupuesto - costeEsperado;

        const kpiValues = {
            presupuesto: formatCents(presupuesto),
            costeActual: formatCents(costeActual),
            costeEsperado: formatCents(costeEsperado),
            facturado: formatCents(facturado),
            pendienteFacturar: formatCents(pendienteFacturar),
            beneficioEsperado: formatCents(beneficioEsperado),
        };

        const financialCardsHtml = FINANCIAL_KPIS.map(kpi =>
            FinancialKpiCard({ ...kpi, value: kpiValues[kpi.key] })
        ).join('');

        const renderCard = (cardKey, title, tabs) => `
            <div class="bg-white dark:bg-base-900 rounded-2xl shadow-card dark:shadow-card-dark border border-base-200 dark:border-base-800 overflow-hidden">
                <div class="p-5 pb-0">
                    <h2 class="text-base font-semibold text-base-900 dark:text-white mb-3">${sanitizeHTML(title)}</h2>
                    <div class="border-b border-base-200 dark:border-base-800">
                        <div class="flex -mb-px overflow-x-auto">
                            ${this.renderTabsLine(cardKey, tabs)}
                        </div>
                    </div>
                </div>
                <div id="card-${cardKey}-content" class="p-5 pt-4"></div>
            </div>`;

        const html = `
        <div class="space-y-4 sm:space-y-6">
            <div class="bg-white dark:bg-base-900 rounded-2xl shadow-card dark:shadow-card-dark border border-base-200 dark:border-base-800 p-5">
                <h2 class="text-base font-semibold text-base-900 dark:text-white mb-4">Resumen Financiero</h2>
                <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                    ${financialCardsHtml}
                </div>
            </div>

            ${renderCard('financiera', 'Gestión Financiera', ['presupuestos', 'facturas', 'gastos'])}
            ${renderCard('operativa', 'Gestión Operativa', ['planificacion', 'ejecucion'])}
            ${renderCard('logistica', 'Gestión Logística', ['requisiciones'])}
            ${renderCard('documental', 'Gestión Documental', ['contratos', 'planos', 'galeria'])}
        </div>`;

        return sanitizeHTML(html);
    }

    renderTabsLine(cardKey, tabs) {
        return tabs.map(tab => {
            const isActive = this.activeTabs[cardKey] === tab;
            const icon = TAB_ICONS[tab] || 'tab';
            return `
            <button class="proyecto-card-tab flex items-center gap-1.5 px-4 py-2 border-b-2 font-medium text-sm transition-all duration-300 ease-in-out whitespace-nowrap flex-shrink-0 ${
                isActive
                    ? 'border-primary-600 text-primary-600 dark:text-primary-400 bg-primary-50/50 dark:bg-primary-900/20'
                    : 'border-transparent text-base-500 hover:text-base-700 hover:border-base-300 dark:text-base-400 dark:hover:text-base-200 dark:hover:border-base-600'
            }" data-card="${cardKey}" data-tab="${tab}">
                <span class="material-symbols-outlined text-lg">${icon}</span>
                ${this.capitalize(tab)}
            </button>`;
        }).join('');
    }

    capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }
}