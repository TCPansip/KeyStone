import { IDataService } from '../interfaces/IDataService.js';
import defaultData from '../data/mockData.js';

const DB_NAME = 'keystone_beta';
const DB_VERSION = 1;

export class IndexedDBService extends IDataService {
    constructor() {
        super();
        this.db = null;
        this._ready = this._initDB();
    }

    async _initDB() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DB_NAME, DB_VERSION);

            request.onerror = () => reject(request.error);

            request.onsuccess = async () => {
                this.db = request.result;
                // Sembrar datos mock si las stores están vacías
                const stores = ['projects', 'clients', 'materials', 'tareas', 'partesTrabajo',
                                'requisiciones', 'almacenes', 'materialObra', 'presupuestos',
                                'facturas', 'gastos', 'trabajadores', 'documentos'];
                for (const store of stores) {
                    const count = await this._count(store);
                    if (count === 0 && defaultData[store]) {
                        await this._seedStore(store);
                    }
                }
                resolve();
            };

            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                const stores = [
                    'projects', 'clients', 'materials', 'tareas', 'partesTrabajo',
                    'requisiciones', 'almacenes', 'materialObra', 'presupuestos',
                    'facturas', 'gastos', 'trabajadores', 'documentos'
                ];
                stores.forEach(store => {
                    if (!db.objectStoreNames.contains(store)) {
                        db.createObjectStore(store, { keyPath: 'id' });
                    }
                });
            };
        });
    }

    async _ensureReady() {
        if (!this.db) await this._ready;
    }

    async _count(storeName) {
        await this._ensureReady();
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction(storeName, 'readonly');
            const req = tx.objectStore(storeName).count();
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error);
        });
    }

    async _getAll(storeName) {
        await this._ensureReady();
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction(storeName, 'readonly');
            const req = tx.objectStore(storeName).getAll();
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error);
        });
    }

    async _seedStore(storeName) {
        const seeds = defaultData[storeName];
        if (!seeds) return;
        await this._ensureReady();
        const tx = this.db.transaction(storeName, 'readwrite');
        const store = tx.objectStore(storeName);
        for (const item of seeds) {
            store.add(item);
        }
        return new Promise((resolve, reject) => {
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
    }

    async _add(storeName, item) {
        await this._ensureReady();
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction(storeName, 'readwrite');
            const req = tx.objectStore(storeName).add(item);
            req.onsuccess = () => resolve(item);
            req.onerror = () => reject(req.error);
        });
    }

    async _update(storeName, item) {
        await this._ensureReady();
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction(storeName, 'readwrite');
            const req = tx.objectStore(storeName).put(item);
            req.onsuccess = () => resolve(item);
            req.onerror = () => reject(req.error);
        });
    }

    async _delete(storeName, id) {
        await this._ensureReady();
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction(storeName, 'readwrite');
            const req = tx.objectStore(storeName).delete(id);
            req.onsuccess = () => resolve();
            req.onerror = () => reject(req.error);
        });
    }

    // ─── Accesores ─────────────────────────────────
    async getProjects() { return this._getAll('projects'); }
    async getClients() { return this._getAll('clients'); }
    async getMaterials() { return this._getAll('materials'); }
    async getTareas() { return this._getAll('tareas'); }
    async getPartesTrabajo() { return this._getAll('partesTrabajo'); }
    async getTrabajadores() { return this._getAll('trabajadores'); }
    async getRequisiciones() { return this._getAll('requisiciones'); }
    async getAlmacenes() { return this._getAll('almacenes'); }
    async getMaterialObra() { return this._getAll('materialObra'); }
    async getPresupuestos() { return this._getAll('presupuestos'); }
    async getFacturas() { return this._getAll('facturas'); }
    async getGastos() { return this._getAll('gastos'); }
    async getDocumentos() { return this._getAll('documentos'); }

    async getTareasByProject(projectId) {
        const tareas = await this.getTareas();
        return tareas.filter(t => t.proyecto_id === projectId);
    }

    async getDocumentosByProject(projectId, tipo) {
        const docs = await this.getDocumentos();
        return docs.filter(d => d.proyecto_id === projectId && d.tipo === tipo);
    }

    // ─── Mutaciones ───────────────────────────────
    async addProject(project) { return this._add('projects', project); }
    async addClient(client) { return this._add('clients', client); }
    async addMaterial(material) { return this._add('materials', material); }
    async addTarea(tarea) { return this._add('tareas', tarea); }
    async addParteTrabajo(pt) { return this._add('partesTrabajo', pt); }
    async addTrabajador(trab) { return this._add('trabajadores', trab); }
    async addRequisicion(req) { return this._add('requisiciones', req); }
    async addAlmacen(alm) { return this._add('almacenes', alm); }
    async addMaterialObra(mo) { return this._add('materialObra', mo); }
    async addPresupuesto(pre) { return this._add('presupuestos', pre); }
    async addFactura(fac) { return this._add('facturas', fac); }
    async addGasto(gas) { return this._add('gastos', gas); }
    async addDocumento(doc) { return this._add('documentos', doc); }

    async deleteProject(id) { return this._delete('projects', id); }
    async deleteClient(id) { return this._delete('clients', id); }
    async deleteMaterial(id) { return this._delete('materials', id); }
    async deleteTarea(id) { return this._delete('tareas', id); }
    async deleteParteTrabajo(id) { return this._delete('partesTrabajo', id); }
    async deleteTrabajador(id) { return this._delete('trabajadores', id); }
    async deleteRequisicion(id) { return this._delete('requisiciones', id); }
    async deleteAlmacen(id) { return this._delete('almacenes', id); }
    async deleteMaterialObra(id) { return this._delete('materialObra', id); }
    async deletePresupuesto(id) { return this._delete('presupuestos', id); }
    async deleteFactura(id) { return this._delete('facturas', id); }
    async deleteGasto(id) { return this._delete('gastos', id); }
    async deleteDocumento(id) { return this._delete('documentos', id); }

    async updateProject(id, data) { return this._update('projects', { ...data, id }); }
    async updateClient(id, data) { return this._update('clients', { ...data, id }); }
    async updateMaterial(id, data) { return this._update('materials', { ...data, id }); }
    async updateTarea(id, data) { return this._update('tareas', { ...data, id }); }
    async updateParteTrabajo(id, data) { return this._update('partesTrabajo', { ...data, id }); }
    async updateTrabajador(id, data) { return this._update('trabajadores', { ...data, id }); }
    async updateRequisicion(id, data) { return this._update('requisiciones', { ...data, id }); }
    async updateAlmacen(id, data) { return this._update('almacenes', { ...data, id }); }
    async updateMaterialObra(id, data) { return this._update('materialObra', { ...data, id }); }
    async updatePresupuesto(id, data) { return this._update('presupuestos', { ...data, id }); }
    async updateFactura(id, data) { return this._update('facturas', { ...data, id }); }
    async updateGasto(id, data) { return this._update('gastos', { ...data, id }); }
    async updateDocumento(id, data) { return this._update('documentos', { ...data, id }); }
}