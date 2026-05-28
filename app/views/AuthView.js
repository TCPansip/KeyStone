export class AuthView {
    render() {
        document.getElementById('app').innerHTML = `
        <div class="w-full h-full flex items-center justify-center p-4">
            <div class="bg-white dark:bg-gray-900 w-full max-w-md rounded-2xl shadow-md border border-gray-200 dark:border-gray-800 p-8 transition-all">
                <!-- Logo y título -->
                <div class="text-center mb-8">
                    <div class="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-blue-600 text-white mb-4 shadow-lg">
                        <span class="material-symbols-outlined icon-xl">architecture</span>
                    </div>
                    <h1 class="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">KeyStone ERP</h1>
                    <p class="text-gray-500 dark:text-gray-400 mt-1 font-medium">Sistema de Gestión v2.0</p>
                </div>

                <!-- Formulario -->
                <form id="login-form" class="space-y-5">
                    <div class="flex flex-col gap-1.5">
                        <label class="text-sm font-medium text-gray-700 dark:text-gray-300">Correo electrónico</label>
                        <input type="email" value="demo@keystone.com" class="px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm" required>
                    </div>
                    <div class="flex flex-col gap-1.5 relative">
                        <label class="text-sm font-medium text-gray-700 dark:text-gray-300">Contraseña</label>
                        <input type="password" id="password-input" value="123456" class="px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm pr-12" required>
                        <button type="button" id="toggle-password" class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors mt-4">
                            <span class="material-symbols-outlined">visibility</span>
                        </button>
                    </div>
                    <div class="flex flex-col gap-1.5">
                        <label class="text-sm font-medium text-gray-700 dark:text-gray-300">Simular Rol</label>
                        <select id="role-select" class="px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm cursor-pointer appearance-none">
                            <option value="Administrador">Administrador (Todos los permisos)</option>
                            <option value="Gerente">Gerente (Lectura/KPIs)</option>
                            <option value="Arquitecto">Arquitecto (Proyectos)</option>
                            <option value="Capataz">Jefe de Obra (Inventario)</option>
                        </select>
                    </div>
                    <button type="submit" class="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold shadow-md hover:shadow-lg transition-all mt-6 active:scale-95">
                        Iniciar Sesión
                    </button>
                </form>
            </div>
        </div>`;

        // Alternar visibilidad de contraseña
        document.getElementById('toggle-password')?.addEventListener('click', () => {
            const passInput = document.getElementById('password-input');
            const icon = document.querySelector('#toggle-password span');
            if (passInput.type === 'password') {
                passInput.type = 'text';
                icon.textContent = 'visibility_off';
            } else {
                passInput.type = 'password';
                icon.textContent = 'visibility';
            }
        });
    }
}