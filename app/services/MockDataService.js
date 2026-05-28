import { IDataService } from '../interfaces/IDataService.js';
import defaultData from '../data/mockData.js';

const STORAGE_KEY = 'keystone_data';

export class MockDataService extends IDataService {
    constructor() {
        super();
        this.load();
    }

    // ─── Persistencia ──────────────────────────────
    load() {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                const data = JSON.parse(saved);
                this.projects = data.projects || [];
                this.clients = data.clients || [];
                this.materials = data.materials || [];
                this.tareas = data.tareas || [];
                this.partesTrabajo = data.partesTrabajo || [];
                this.trabajadores = data.trabajadores || [];
                this.requisiciones = data.requisiciones || [];
                this.almacenes = data.almacenes || [];
                this.materialObra = data.materialObra || [];
                this.presupuestos = data.presupuestos || [];
                this.facturas = data.facturas || [];
                this.gastos = data.gastos || [];
                this.documentos = data.documentos || [];
            } catch (e) {
                console.warn('Datos corruptos en localStorage, cargando por defecto', e);
                this.loadDefaults();
            }
        } else {
            this.loadDefaults();
        }
    }

    loadDefaults() {
        this.projects = defaultData.projects ? [...defaultData.projects] : [];
        this.clients = defaultData.clients ? [...defaultData.clients] : [];
        this.materials = defaultData.materials ? [...defaultData.materials] : [];
        this.tareas = defaultData.tareas ? [...defaultData.tareas] : [];
        this.partesTrabajo = defaultData.partesTrabajo ? [...defaultData.partesTrabajo] : [];
        this.trabajadores = defaultData.trabajadores ? [...defaultData.trabajadores] : [];
        this.requisiciones = defaultData.requisiciones ? [...defaultData.requisiciones] : [];
        this.almacenes = defaultData.almacenes ? [...defaultData.almacenes] : [];
        this.materialObra = defaultData.materialObra ? [...defaultData.materialObra] : [];
        this.presupuestos = defaultData.presupuestos ? [...defaultData.presupuestos] : [];
        this.facturas = defaultData.facturas ? [...defaultData.facturas] : [];
        this.gastos = defaultData.gastos ? [...defaultData.gastos] : [];
        this.documentos = defaultData.documentos ? [...defaultData.documentos] : [];
        this.save();
    }

    save() {
        const data = {
            projects: this.projects,
            clients: this.clients,
            materials: this.materials,
            tareas: this.tareas,
            partesTrabajo: this.partesTrabajo,
            trabajadores: this.trabajadores,
            requisiciones: this.requisiciones,
            almacenes: this.almacenes,
            materialObra: this.materialObra,
            presupuestos: this.presupuestos,
            facturas: this.facturas,
            gastos: this.gastos,
            documentos: this.documentos
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }

    // ─── Accesores ─────────────────────────────────
    getProjects()       { return this.projects; }
    getClients()        { return this.clients; }
    getMaterials()      { return this.materials; }
    getTareas()         { return this.tareas; }
    getPartesTrabajo()  { return this.partesTrabajo; }
    getTrabajadores()   { return this.trabajadores; }
    getRequisiciones()  { return this.requisiciones; }
    getAlmacenes()      { return this.almacenes; }
    getMaterialObra()   { return this.materialObra; }
    getPresupuestos()   { return this.presupuestos; }
    getFacturas()       { return this.facturas; }
    getGastos()         { return this.gastos; }
    getDocumentos()     { return this.documentos; }

    getTareasByProject(projectId) {
        return this.tareas.filter(t => t.proyecto_id === projectId);
    }
    getDocumentosByProject(projectId, tipo) {
        return this.documentos.filter(d => d.proyecto_id === projectId && d.tipo === tipo);
    }

    // ─── Eliminaciones ─────────────────────────────
    deleteProject(id)      { this._delete('projects', id); }
    deleteClient(id)       { this._delete('clients', id); }
    deleteMaterial(id)     { this._delete('materials', id); }
    deleteTarea(id)        { this._delete('tareas', id); }
    deleteParteTrabajo(id) { this._delete('partesTrabajo', id); }
    deleteTrabajador(id)   { this._delete('trabajadores', id); }
    deleteRequisicion(id)  { this._delete('requisiciones', id); }
    deleteAlmacen(id)      { this._delete('almacenes', id); }
    deleteMaterialObra(id) { this._delete('materialObra', id); }
    deletePresupuesto(id)  { this._delete('presupuestos', id); }
    deleteFactura(id)      { this._delete('facturas', id); }
    deleteGasto(id)        { this._delete('gastos', id); }
    deleteDocumento(id)    { this._delete('documentos', id); }

    _delete(collectionName, id) {
        this[collectionName] = this[collectionName].filter(item => item.id !== id);
        this.save();
    }

    // ─── Agregados ────────────────────────────────
    addProject(project)         { this._add('projects', project, 'P-'); }
    addClient(client)           { this._add('clients', client, 'C-'); }
    addMaterial(material)       { this._add('materials', material, 'MAT-'); }
    addTarea(tarea)             { this._add('tareas', tarea, 'TAR-'); }
    addParteTrabajo(pt)         { this._add('partesTrabajo', pt, 'PT-'); }
    addTrabajador(trab)         { this._add('trabajadores', trab, 'TRAB-'); }
    addRequisicion(req)         { this._add('requisiciones', req, 'REQ-'); }
    addAlmacen(alm)             { this._add('almacenes', alm, 'ALM-'); }
    addMaterialObra(mo)         { this._add('materialObra', mo, 'MO-'); }
    addPresupuesto(pre)         { this._add('presupuestos', pre, 'PRE-'); }
    addFactura(fac)             { this._add('facturas', fac, 'FAC-'); }
    addGasto(gas)               { this._add('gastos', gas, 'GAS-'); }
    addDocumento(doc)           { this._add('documentos', doc, 'DOC-'); }

    _add(collectionName, item, prefix) {
        const maxId = this[collectionName].reduce((max, i) => {
            const num = parseInt(i.id.split('-')[1]) || 0;
            return Math.max(max, num);
        }, 0);
        item.id = `${prefix}${String(maxId + 1).padStart(3, '0')}`;
        this[collectionName].push(item);
        this.save();
    }

    // ─── Actualizaciones ───────────────────────────
    updateProject(id, data)      { this._update('projects', id, data); }
    updateClient(id, data)       { this._update('clients', id, data); }
    updateMaterial(id, data)     { this._update('materials', id, data); }
    updateTarea(id, data)        { this._update('tareas', id, data); }
    updateParteTrabajo(id, data) { this._update('partesTrabajo', id, data); }
    updateTrabajador(id, data)   { this._update('trabajadores', id, data); }
    updateRequisicion(id, data)  { this._update('requisiciones', id, data); }
    updateAlmacen(id, data)      { this._update('almacenes', id, data); }
    updateMaterialObra(id, data) { this._update('materialObra', id, data); }
    updatePresupuesto(id, data)  { this._update('presupuestos', id, data); }
    updateFactura(id, data)      { this._update('facturas', id, data); }
    updateGasto(id, data)        { this._update('gastos', id, data); }
    updateDocumento(id, data)    { this._update('documentos', id, data); }

    _update(collectionName, id, data) {
        const index = this[collectionName].findIndex(item => item.id === id);
        if (index !== -1) {
            this[collectionName][index] = { ...this[collectionName][index], ...data };
            this.save();
            return true;
        }
        return false;
    }
}