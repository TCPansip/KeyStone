export class DashboardAdminView {
    render() {
        const kpis = [
            { title: 'Proyectos Activos', value: '12', icon: 'work', color: 'text-blue-600 bg-blue-100 dark:bg-blue-900/60 border border-blue-200 dark:border-blue-800' },
            { title: 'Presupuesto Total', value: '1.2M €', icon: 'payments', color: 'text-emerald-600 bg-emerald-100 dark:bg-emerald-900/60 border border-emerald-200 dark:border-emerald-800' },
            { title: 'Tareas Pendientes', value: '34', icon: 'assignment', color: 'text-amber-600 bg-amber-100 dark:bg-amber-900/60 border border-amber-200 dark:border-amber-800' },
            { title: 'Alertas', value: '5', icon: 'warning', color: 'text-red-600 bg-red-100 dark:bg-red-900/60 border border-red-200 dark:border-red-800' },
        ];
        const activities = [
            { text: 'Presupuesto aprobado - Res. Los Pinos', time: 'Hace 2h' },
            { text: 'Material recibido en obra', time: 'Hace 4h' },
            { text: 'Nueva tarea: Cimentación', time: 'Ayer' }
        ];
        return `
        <div class="space-y-6">
            <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 class="text-3xl font-extrabold text-blue-950 dark:text-blue-50 tracking-tight">Panel de Control</h1>
                    <p class="text-slate-500 dark:text-slate-400 font-medium">Resumen general y estado del sistema</p>
                </div>
                <button data-action="show-info-toast" class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full font-bold shadow-md hover:shadow-lg transition-all active:scale-95 flex items-center gap-2">
                    <span class="material-symbols-outlined">add</span> Nueva Acción
                </button>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                ${kpis.map(kpi => `
                    <div class="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-md border border-slate-200 dark:border-slate-800 flex items-center gap-5 cursor-pointer hover:-translate-y-1 hover:shadow-xl transition-all duration-300 active:scale-95">
                        <div class="p-4 rounded-2xl shadow-sm ${kpi.color}">
                            <span class="material-symbols-outlined icon-lg">${kpi.icon}</span>
                        </div>
                        <div>
                            <p class="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">${kpi.title}</p>
                            <h3 class="text-2xl font-black text-slate-800 dark:text-slate-100 mt-1">${kpi.value}</h3>
                        </div>
                    </div>
                `).join('')}
            </div>
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div class="lg:col-span-2 bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-md border border-slate-200 dark:border-slate-800 hover:shadow-xl transition-shadow">
                    <h3 class="text-xl font-bold text-blue-950 dark:text-blue-100 mb-8 flex items-center gap-2"><span class="material-symbols-outlined text-blue-600">bar_chart</span> Evolución Financiera</h3>
                    <div class="h-64 flex items-end gap-3 text-xs text-slate-500 font-bold">
                        ${[40,70,45,90,65,85,100].map((h,i) => `
                            <div class="flex-1 flex flex-col justify-end gap-3 relative group h-full">
                                <div class="w-full bg-slate-100 dark:bg-slate-800 rounded-t-xl relative overflow-hidden h-full">
                                    <div class="absolute bottom-0 w-full bg-blue-600 rounded-t-xl transition-all duration-1000" style="height: ${h}%"></div>
                                </div>
                                <span class="text-center bg-slate-100 dark:bg-slate-800 rounded-full py-1">M${i+1}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div class="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-md border border-slate-200 dark:border-slate-800 hover:shadow-xl transition-shadow">
                    <h3 class="text-xl font-bold text-blue-950 dark:text-blue-100 mb-6 flex items-center gap-2"><span class="material-symbols-outlined text-blue-600">history</span> Actividad Reciente</h3>
                    <div class="space-y-4">
                        ${activities.map(act => `
                            <div class="flex gap-4 items-start p-3 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-2xl transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-700">
                                <div class="w-3 h-3 mt-1.5 rounded-full bg-blue-500 shadow-md shadow-blue-500/50 flex-shrink-0"></div>
                                <div>
                                    <p class="text-sm font-bold text-slate-800 dark:text-slate-200">${act.text}</p>
                                    <p class="text-xs font-semibold text-slate-400 mt-1">${act.time}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>`;
    }
}