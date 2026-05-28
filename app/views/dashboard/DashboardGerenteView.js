export class DashboardGerenteView {
    render() {
        return `
        <div class="space-y-6">
            <h1 class="text-3xl font-extrabold text-blue-950 dark:text-blue-50 tracking-tight">Panel de Control (Gerente)</h1>
            <p class="text-slate-500 dark:text-slate-400">Acceso de solo lectura a KPIs financieros</p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div class="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-md border border-slate-200 dark:border-slate-800">
                    <h3 class="text-lg font-bold">Ingresos Mensuales</h3>
                    <div class="text-3xl font-black mt-2">€ 245.000</div>
                </div>
                <div class="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-md border border-slate-200 dark:border-slate-800">
                    <h3 class="text-lg font-bold">Margen Neto</h3>
                    <div class="text-3xl font-black mt-2">18.2%</div>
                </div>
            </div>
        </div>`;
    }
}