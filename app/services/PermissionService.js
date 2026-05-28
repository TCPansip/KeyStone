export class PermissionService {
    constructor(authService) {
        this.authService = authService;
    }

    getPermissions() {
        const user = this.authService.getUser();
        if (!user) return {};
        const role = user.role;
        // Defined in config/permissions.js
        return PERMISSIONS[role] || {};
    }

    hasPermission(permission) {
        const perms = this.getPermissions();
        return perms[permission] === true;
    }
}

const PERMISSIONS = {
    Administrador: {
        dashboard: true,
        proyectos: true,
        clientes: true,
        materiales: true,
        partes_trabajo: true,
        requisiciones: true,
        almacen: true,
        material_obra: true,
        presupuestos: true,
        facturas: true,
        gastos: true,
        rrhh: true,
        configuracion: true,
    },
    Gerente: {
        dashboard: true,
        proyectos: false,
        clientes: false,
        materiales: false,
        partes_trabajo: false,
        requisiciones: false,
        almacen: false,
        material_obra: false,
        presupuestos: false,
        facturas: false,
        gastos: false,
    },
    Arquitecto: {
        dashboard: true,
        proyectos: true,
        clientes: false,
        materiales: false,
        partes_trabajo: true,
        requisiciones: false,
        almacen: false,
        material_obra: false,
    },
    Capataz: {
        dashboard: true,
        proyectos: true,
        clientes: false,
        materiales: true,
        partes_trabajo: true,
        requisiciones: true,
        almacen: true,
        material_obra: true,
    }
};