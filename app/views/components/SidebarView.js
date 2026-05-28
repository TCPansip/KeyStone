export function renderSidebar(permissions) {
    const sidebar = document.getElementById('sidebar');
    if (!sidebar) return;

    const currentHash = window.location.hash.slice(1) || '/dashboard';

    const items = [
        {
            title: 'Principal',
            entries: [
                { id: 'dashboard', label: 'Dashboard', icon: 'dashboard', permission: null }
            ]
        },
        {
            title: 'Gestión Operativa',
            entries: [
                { id: 'proyectos', label: 'Proyectos', icon: 'work', permission: 'proyectos' },
                { id: 'planificacion', label: 'Planificación', icon: 'event_note', permission: 'planificacion' },
                { id: 'ejecucion', label: 'Ejecución', icon: 'engineering', permission: 'ejecucion' },
                { id: 'partes_trabajo', label: 'Partes de Trabajo', icon: 'assignment_ind', permission: 'partes_trabajo' }
            ]
        },
        {
            title: 'Gestión Logística',
            entries: [
                { id: 'materiales', label: 'Materiales', icon: 'category', permission: 'materiales' },
                { id: 'almacen', label: 'Almacén', icon: 'warehouse', permission: 'almacen' },
                { id: 'material_obra', label: 'Material en Obra', icon: 'construction', permission: 'material_obra' },
                { id: 'requisiciones', label: 'Requisiciones', icon: 'receipt_long', permission: 'requisiciones' }
            ]
        },
        {
            title: 'Gestión Financiera',
            entries: [
                { id: 'presupuestos', label: 'Presupuestos', icon: 'request_quote', permission: 'presupuestos' },
                { id: 'facturas', label: 'Facturas', icon: 'receipt', permission: 'facturas' },
                { id: 'gastos', label: 'Gastos', icon: 'account_balance_wallet', permission: 'gastos' }
            ]
        },
        {
            title: 'Gestión Comercial',
            entries: [
                { id: 'clientes', label: 'Directorio Clientes', icon: 'groups', permission: 'clientes' }
            ]
        },
        {
            title: 'Gestión de Recursos Humanos',
            entries: [
                { id: 'trabajadores', label: 'Trabajadores', icon: 'badge', permission: 'trabajadores' }
            ]
        },
        {
            title: 'Gestión Documental',
            entries: [
                { id: 'contratos', label: 'Contratos', icon: 'description', permission: 'contratos' },
                { id: 'planos', label: 'Planos', icon: 'map', permission: 'planos' },
                { id: 'galeria', label: 'Galería', icon: 'photo_library', permission: 'galeria' }
            ]
        }
    ];

    // Función para comprobar si un permiso permite al menos lectura
    const canRead = (permKey) => {
        if (!permKey) return true; // sin restricción
        const perm = permissions[permKey];
        if (!perm) return false;
        // Soporte para objetos { read, write, delete } o booleanos antiguos
        if (typeof perm === 'object') return perm.read === true;
        return perm === true; // booleano simple
    };

    const navHTML = items.map(cat => {
        const entriesHTML = cat.entries
            .filter(e => !e.permission || canRead(e.permission))
            .map(e => {
                const isActive = currentHash === '/' + e.id;
                return `
                <button data-route="${e.id}" class="sidebar-item ${isActive ? 'active' : ''}">
                    <span class="material-symbols-outlined">${e.icon}</span>
                    ${e.label}
                </button>`;
            }).join('');

        if (!entriesHTML) return '';

        return `
        <div>
            <h4 class="sidebar-section-title">${cat.title}</h4>
            <div class="space-y-1">
                ${entriesHTML}
            </div>
        </div>`;
    }).join('');

    sidebar.innerHTML = `
        <div class="sidebar-header">
            <div class="flex items-center gap-3">
                <div class="p-2 bg-blue-100 dark:bg-blue-900/40 rounded-xl">
                    <span class="material-symbols-outlined icon-lg text-blue-700 dark:text-blue-400">architecture</span>
                </div>
                <span class="sidebar-logo">KeyStone</span>
            </div>
            <button data-action="toggle-sidebar" class="ml-auto lg:hidden text-slate-500 p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg active:scale-95 transition-all">
                <span class="material-symbols-outlined">close</span>
            </button>
        </div>
        <nav class="sidebar-nav">${navHTML}</nav>`;
}