export class ToastView {
    static show(message, type = 'info') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        const styles = {
            success: 'bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950 dark:border-emerald-800 dark:text-emerald-200',
            error: 'bg-red-50 border-red-200 text-red-800 dark:bg-red-950 dark:border-red-800 dark:text-red-200',
            info: 'bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-950 dark:border-blue-800 dark:text-blue-200'
        };
        const icons = { success: 'check_circle', error: 'error', info: 'info' };
        toast.className = `flex items-center gap-3 px-5 py-3.5 rounded-2xl border shadow-soft dark:shadow-soft-dark transform transition-all duration-300 translate-y-10 opacity-0 ${styles[type]} pointer-events-auto`;
        toast.innerHTML = `
            <span class="material-symbols-outlined" style="font-size:22px">${icons[type]}</span>
            <span class="text-sm font-medium">${message}</span>`;
        container.appendChild(toast);
        requestAnimationFrame(() => toast.classList.remove('translate-y-10', 'opacity-0'));
        setTimeout(() => {
            toast.classList.add('opacity-0', 'scale-95');
            setTimeout(() => toast.remove(), 300);
        }, 3500);
    }
}