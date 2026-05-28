import { BaseView } from "../BaseView.js";

export class MaterialObraView extends BaseView {
  constructor(container) {
    super(container);
    this.router = container.get("router");
  }

  render(data = {}) {
    const items = data.items || [];
    this.root.innerHTML = `
      <div class="flex h-full bg-slate-100 dark:bg-slate-950">
        ${this._sidebar()}
        <main class="flex-1 flex flex-col min-w-0 h-full">
          ${this._header()}
          <div class="flex-1 overflow-y-auto p-6">
            <h1 class="text-3xl font-extrabold mb-6 font-heading">Material en Obra</h1>
            <div class="bg-white dark:bg-slate-900 rounded-3xl shadow-md border overflow-hidden">
              <table class="w-full text-left">
                <thead class="bg-slate-50 dark:bg-slate-800/60">
                  <tr>
                    <th class="px-6 py-4 text-sm font-bold">Material</th>
                    <th class="px-6 py-4 text-sm font-bold">Cantidad</th>
                    <th class="px-6 py-4 text-sm font-bold">Proyecto</th>
                  </tr>
                </thead>
                <tbody class="divide-y">
                  ${items.map(item => `
                    <tr>
                      <td class="px-6 py-4 font-medium">${item.material?.name || item.inventario_id}</td>
                      <td class="px-6 py-4">${item.cantidad}</td>
                      <td class="px-6 py-4">${item.proyecto_id || 'Sin asignar'}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    `;
  }
  afterRender() { /* bindings */ }
  _sidebar() { /* ... */ }
  _header() { /* ... */ }
}