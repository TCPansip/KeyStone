export function renderSidebar(permissions) {
    const sidebar = document.getElementById('sidebar');
    if (!sidebar) return;

    const currentHash = window.location.hash.slice(1) || '/dashboard';

    const items = [
        {
            title: 'Principal',
            icon: 'dashboard',
            entries: [
                { id: 'dashboard', label: 'Dashboard', icon: 'dashboard', permission: null }
            ]
        },
        {
            title: 'Gestión Operativa',
            icon: 'work',
            entries: [
                { id: 'proyectos', label: 'Proyectos', icon: 'work', permission: 'proyectos' },
                { id: 'planificacion', label: 'Planificación', icon: 'event_note', permission: 'planificacion' },
                { id: 'ejecucion', label: 'Ejecución', icon: 'engineering', permission: 'ejecucion' },
                { id: 'partes_trabajo', label: 'Partes de Trabajo', icon: 'assignment_ind', permission: 'partes_trabajo' }
            ]
        },
        {
            title: 'Gestión Logística',
            icon: 'warehouse',
            entries: [
                { id: 'materiales', label: 'Materiales', icon: 'category', permission: 'materiales' },
                { id: 'almacen', label: 'Almacén', icon: 'warehouse', permission: 'almacen' },
                { id: 'material_obra', label: 'Material en Obra', icon: 'construction', permission: 'material_obra' },
                { id: 'requisiciones', label: 'Requisiciones', icon: 'receipt_long', permission: 'requisiciones' }
            ]
        },
        {
            title: 'Gestión Financiera',
            icon: 'account_balance',
            entries: [
                { id: 'presupuestos', label: 'Presupuestos', icon: 'request_quote', permission: 'presupuestos' },
                { id: 'facturas', label: 'Facturas', icon: 'receipt', permission: 'facturas' },
                { id: 'gastos', label: 'Gastos', icon: 'account_balance_wallet', permission: 'gastos' }
            ]
        },
        {
            title: 'Gestión Comercial',
            icon: 'groups',
            entries: [
                { id: 'clientes', label: 'Directorio Clientes', icon: 'groups', permission: 'clientes' }
            ]
        },
        {
            title: 'Gestión de RR.HH.',
            icon: 'badge',
            entries: [
                { id: 'trabajadores', label: 'Trabajadores', icon: 'badge', permission: 'trabajadores' }
            ]
        },
        {
            title: 'Gestión Documental',
            icon: 'folder',
            entries: [
                { id: 'contratos', label: 'Contratos', icon: 'description', permission: 'contratos' },
                { id: 'planos', label: 'Planos', icon: 'map', permission: 'planos' },
                { id: 'galeria', label: 'Galería', icon: 'photo_library', permission: 'galeria' }
            ]
        }
    ];

    const canRead = (permKey) => {
        if (!permKey) return true;
        const perm = permissions[permKey];
        if (!perm) return false;
        if (typeof perm === 'object') return perm.read === true;
        return perm === true;
    };

    let collapsedSections = {};
    try {
        collapsedSections = JSON.parse(localStorage.getItem('sidebar-collapsed') || '{}');
    } catch (e) {}

    let activeSectionIndex = 0;
    items.forEach((cat, idx) => {
        const hasActive = cat.entries.some(e => currentHash === '/' + e.id);
        if (hasActive) activeSectionIndex = idx;
    });

    let navHTML = '';
    items.forEach((cat, index) => {
        const entriesHTML = cat.entries
            .filter(e => !e.permission || canRead(e.permission))
            .map(e => {
                const isActive = currentHash === '/' + e.id;
                return `
                <button data-route="${e.id}" class="w-full flex items-center gap-3 pl-6 pr-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group ${
                    isActive
                        ? 'bg-primary-100 dark:bg-primary-900/60 text-primary-800 dark:text-primary-200 shadow-sm'
                        : 'text-base-600 hover:bg-base-100 dark:text-base-400 dark:hover:bg-base-800/60 dark:hover:text-base-200'
                }">
                    <span class="material-symbols-outlined text-lg transform transition-transform duration-200 ${
                        isActive ? 'scale-110' : 'group-hover:scale-110'
                    }">${e.icon}</span>
                    ${e.label}
                </button>`;
            }).join('');

        if (!entriesHTML) return;

        const isCollapsed = index === 0 ? false : (collapsedSections[`section-${index}`] ?? (index !== activeSectionIndex));
        const sectionActiveClass = (index === activeSectionIndex) ? 'active-section' : '';

        navHTML += `
        <div class="mb-2 ${sectionActiveClass} ${sectionActiveClass ? 'bg-primary-50/70 dark:bg-primary-900/20 rounded-xl px-1 py-1' : ''}">
            <button class="sidebar-section-toggle w-full flex items-center gap-2 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider transition-colors ${
                sectionActiveClass ? 'text-primary-700 dark:text-primary-300' : 'text-base-400 dark:text-base-500 hover:text-base-600 dark:hover:text-base-300'
            }" data-collapse="section-${index}">
                <span class="material-symbols-outlined text-base transform transition-transform duration-200 ${sectionActiveClass ? 'scale-110' : 'group-hover:scale-110'}">${cat.icon}</span>
                <span class="flex-1 text-left">${cat.title}</span>
                <span class="material-symbols-outlined text-sm transition-transform duration-300 ${isCollapsed ? '' : 'rotate-180'}" id="arrow-section-${index}">expand_more</span>
            </button>
            <div id="section-${index}" class="space-y-0.5 overflow-hidden transition-all duration-300 ${isCollapsed ? 'max-h-0 opacity-0' : 'max-h-96 opacity-100'}">
                ${entriesHTML}
            </div>
        </div>`;
    });

    const nav = sidebar.querySelector('nav');
    const scrollTop = nav ? nav.scrollTop : 0;

    sidebar.innerHTML = `
        <div class="h-16 flex items-center px-4 border-b border-base-200 dark:border-base-800">
            <div class="flex items-center gap-2.5">
                <div class="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                    <span class="material-symbols-outlined text-white text-base">architecture</span>
                </div>
                <span class="text-lg font-bold text-base-900 dark:text-white tracking-tight">KeyStone</span>
            </div>
            <button data-action="toggle-sidebar" class="ml-auto lg:hidden text-base-500 hover:bg-base-100 dark:hover:bg-base-800 p-1.5 rounded-lg transition-colors">
                <span class="material-symbols-outlined">close</span>
            </button>
        </div>
        <nav class="flex-1 px-2 py-4 overflow-y-auto">${navHTML}</nav>`;

    const newNav = sidebar.querySelector('nav');
    if (newNav && scrollTop > 0) {
        newNav.scrollTop = scrollTop;
    }

    sidebar.querySelectorAll('.sidebar-section-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.dataset.collapse;
            const content = sidebar.querySelector(`#${targetId}`);
            const arrow = sidebar.querySelector(`#arrow-${targetId}`);
            if (content) {
                content.classList.toggle('max-h-0');
                content.classList.toggle('opacity-0');
                content.classList.toggle('max-h-96');
                content.classList.toggle('opacity-100');
                if (arrow) arrow.classList.toggle('rotate-180');
                collapsedSections[targetId] = content.classList.contains('max-h-0');
                localStorage.setItem('sidebar-collapsed', JSON.stringify(collapsedSections));
            }
        });
    });
}