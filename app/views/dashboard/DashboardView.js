import { renderSidebar } from '../components/SidebarComponent.js';
import { renderHeader } from '../components/HeaderComponent.js';

export class DashboardView {
    constructor(innerView, container) {
        this.innerView = innerView;
        this.container = container;
    }

    render() {
        const appState = this.container.get('appState');
        const innerHtml = this.innerView.render();
        document.getElementById('app').innerHTML = `
        <div id="main-layout" class="flex w-full h-full">
            <aside id="sidebar" class="fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-base-900 border-r border-base-200 dark:border-base-800 transform -translate-x-full lg:translate-x-0 transition-transform duration-300 flex flex-col shadow-soft dark:shadow-soft-dark"></aside>
            <div id="sidebar-overlay" class="fixed inset-0 bg-base-900/50 dark:bg-base-950/70 z-40 hidden backdrop-blur-sm" data-action="toggle-sidebar"></div>
            <main id="main-content" class="flex-1 flex flex-col min-w-0 h-full relative lg:ml-64">
                <header id="top-header" class="h-16 bg-white/90 dark:bg-base-900/90 backdrop-blur-md border-b border-base-200 dark:border-base-800 sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6 shadow-sm"></header>
                <div class="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
                    <div id="view-container" class="max-w-7xl mx-auto pb-12 animate-fade-in">${innerHtml}</div>
                </div>
            </main>
        </div>`;

        renderSidebar(appState.permissions);
        renderHeader(appState.user, appState.theme, appState.currentPage);

        appState.subscribe((state) => {
            renderSidebar(state.permissions);
            renderHeader(state.user, state.theme, state.currentPage);
        });
    }
}