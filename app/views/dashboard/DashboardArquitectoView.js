export class DashboardArquitectoView {
    render() {
        return `
        <div class="space-y-6">
            <h1 class="text-3xl font-extrabold text-blue-950 dark:text-blue-50 tracking-tight">Panel de Control (Arquitecto)</h1>
            <p class="text-slate-500 dark:text-slate-400">Tus proyectos activos y revisiones pendientes</p>
            <div class="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-md border border-slate-200 dark:border-slate-800">
                <h3 class="text-lg font-bold">Proyectos en diseño</h3>
                <div class="text-3xl font-black mt-2">3</div>
            </div>
        </div>`;
    }
}