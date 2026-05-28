import { IDataService } from '../interfaces/IDataService.js';

const TABLE_PREFIXES = {
    projects: 'P-', clients: 'C-', materials: 'MAT-', tareas: 'TAR-', partes_trabajo: 'PT-',
    trabajadores: 'TRAB-', requisiciones: 'REQ-', almacenes: 'ALM-', material_obra: 'MO-',
    presupuestos: 'PRE-', facturas: 'FAC-', gastos: 'GAS-', documentos: 'DOC-',
};

export class SupabaseService extends IDataService {
    constructor(url, key) {
        super();
        this.client = supabase.createClient(url, key);
    }

    async _ensureId(table, item) {
        if (item.id) return;
        const prefix = TABLE_PREFIXES[table] || '';
        const { data, error } = await this.client
            .from(table)
            .select('id')
            .order('id', { ascending: false })
            .limit(1);
        if (error) throw error;
        let nextNum = 1;
        if (data && data.length > 0) {
            const lastId = data[0].id;
            const match = lastId.match(/\d+/);
            if (match) nextNum = parseInt(match[0]) + 1;
        }
        item.id = `${prefix}${String(nextNum).padStart(3, '0')}`;
    }

    async _getAll(table) {
        const { data, error } = await this.client.from(table).select('*');
        if (error) throw error;
        return data || [];
    }

    async _add(table, item) {
        await this._ensureId(table, item);
        const { data, error } = await this.client.from(table).insert([item]);
        if (error) throw error;
        return data ? data[0] : item;
    }

    async _update(table, id, updates) {
        const { data, error } = await this.client.from(table).update(updates).eq('id', id);
        if (error) throw error;
        return data ? data[0] : updates;
    }

    async _delete(table, id) {
        const { error } = await this.client.from(table).delete().eq('id', id);
        if (error) throw error;
    }

    // ─── Accesores (sin cambios) ─────────────────────
    async getProjects() { return this._getAll('projects'); }
    async getClients() { return this._getAll('clients'); }
    async getMaterials() { return this._getAll('materials'); }
    async getTareas() { return this._getAll('tareas'); }
    async getPartesTrabajo() { return this._getAll('partes_trabajo'); }
    async getTrabajadores() { return this._getAll('trabajadores'); }
    async getRequisiciones() { return this._getAll('requisiciones'); }
    async getAlmacenes() { return this._getAll('almacenes'); }
    async getMaterialObra() { return this._getAll('material_obra'); }
    async getPresupuestos() { return this._getAll('presupuestos'); }
    async getFacturas() { return this._getAll('facturas'); }
    async getGastos() { return this._getAll('gastos'); }
    async getDocumentos() { return this._getAll('documentos'); }

    async getTareasByProject(projectId) {
        const { data, error } = await this.client.from('tareas').select('*').eq('proyecto_id', projectId);
        if (error) throw error;
        return data || [];
    }

    async getDocumentosByProject(projectId, tipo) {
        const { data, error } = await this.client.from('documentos')
            .select('*').eq('proyecto_id', projectId).eq('tipo', tipo);
        if (error) throw error;
        return data || [];
    }

    // ─── Mutaciones (sin cambios) ───────────────────
    async addProject(project) { return this._add('projects', project); }
    async addClient(client) { return this._add('clients', client); }
    async addMaterial(material) { return this._add('materials', material); }
    async addTarea(tarea) { return this._add('tareas', tarea); }
    async addParteTrabajo(pt) { return this._add('partes_trabajo', pt); }
    async addTrabajador(trab) { return this._add('trabajadores', trab); }
    async addRequisicion(req) { return this._add('requisiciones', req); }
    async addAlmacen(alm) { return this._add('almacenes', alm); }
    async addMaterialObra(mo) { return this._add('material_obra', mo); }
    async addPresupuesto(pre) { return this._add('presupuestos', pre); }
    async addFactura(fac) { return this._add('facturas', fac); }
    async addGasto(gas) { return this._add('gastos', gas); }
    async addDocumento(doc) { return this._add('documentos', doc); }

    async deleteProject(id) { return this._delete('projects', id); }
    async deleteClient(id) { return this._delete('clients', id); }
    async deleteMaterial(id) { return this._delete('materials', id); }
    async deleteTarea(id) { return this._delete('tareas', id); }
    async deleteParteTrabajo(id) { return this._delete('partes_trabajo', id); }
    async deleteTrabajador(id) { return this._delete('trabajadores', id); }
    async deleteRequisicion(id) { return this._delete('requisiciones', id); }
    async deleteAlmacen(id) { return this._delete('almacenes', id); }
    async deleteMaterialObra(id) { return this._delete('material_obra', id); }
    async deletePresupuesto(id) { return this._delete('presupuestos', id); }
    async deleteFactura(id) { return this._delete('facturas', id); }
    async deleteGasto(id) { return this._delete('gastos', id); }
    async deleteDocumento(id) { return this._delete('documentos', id); }

    async updateProject(id, data) { return this._update('projects', id, data); }
    async updateClient(id, data) { return this._update('clients', id, data); }
    async updateMaterial(id, data) { return this._update('materials', id, data); }
    async updateTarea(id, data) { return this._update('tareas', id, data); }
    async updateParteTrabajo(id, data) { return this._update('partes_trabajo', id, data); }
    async updateTrabajador(id, data) { return this._update('trabajadores', id, data); }
    async updateRequisicion(id, data) { return this._update('requisiciones', id, data); }
    async updateAlmacen(id, data) { return this._update('almacenes', id, data); }
    async updateMaterialObra(id, data) { return this._update('material_obra', id, data); }
    async updatePresupuesto(id, data) { return this._update('presupuestos', id, data); }
    async updateFactura(id, data) { return this._update('facturas', id, data); }
    async updateGasto(id, data) { return this._update('gastos', id, data); }
    async updateDocumento(id, data) { return this._update('documentos', id, data); }
}