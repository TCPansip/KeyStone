-- =============================================
-- ESQUEMA KEYSTONE ERP - SUPABASE
-- =============================================

-- Proyectos
CREATE TABLE IF NOT EXISTS projects (
    id TEXT PRIMARY KEY,
    nombre TEXT NOT NULL,
    cliente TEXT,
    fase TEXT,
    estado TEXT,
    presupuesto BIGINT DEFAULT 0,
    coste BIGINT DEFAULT 0,
    fecha_inicio TEXT,
    ubicacion TEXT,
    referencia_catastral TEXT
);

-- Clientes
CREATE TABLE IF NOT EXISTS clients (
    id TEXT PRIMARY KEY,
    nombre TEXT NOT NULL,
    email TEXT,
    telefono TEXT,
    estado_captacion TEXT,
    direccion TEXT,
    nif TEXT
);

-- Materiales
CREATE TABLE IF NOT EXISTS materials (
    id TEXT PRIMARY KEY,
    nombre TEXT NOT NULL,
    familia TEXT,
    unidad TEXT,
    stock INT DEFAULT 0,
    coste BIGINT DEFAULT 0,
    beneficio REAL DEFAULT 0,
    ubicacion TEXT
);

-- Tareas
CREATE TABLE IF NOT EXISTS tareas (
    id TEXT PRIMARY KEY,
    proyecto_id TEXT REFERENCES projects(id) ON DELETE CASCADE,
    descripcion TEXT,
    tipo TEXT,
    fase TEXT,
    fecha_inicio TEXT,
    fecha_fin TEXT,
    duracion_dias INT,
    estado TEXT,
    responsable TEXT,
    dependencias TEXT[] DEFAULT '{}'
);

-- Partes de trabajo
CREATE TABLE IF NOT EXISTS partes_trabajo (
    id TEXT PRIMARY KEY,
    tarea_id TEXT REFERENCES tareas(id) ON DELETE CASCADE,
    proyecto TEXT,
    fecha_inicio TEXT,
    descripcion TEXT,
    tipo_duracion TEXT,
    trabajadores TEXT[] DEFAULT '{}'
);

-- Trabajadores
CREATE TABLE IF NOT EXISTS trabajadores (
    id TEXT PRIMARY KEY,
    nombre TEXT NOT NULL,
    puesto TEXT,
    especialidad TEXT,
    telefono TEXT,
    email TEXT,
    activo BOOLEAN DEFAULT true,
    coste_diario BIGINT DEFAULT 0
);

-- Requisiciones
CREATE TABLE IF NOT EXISTS requisiciones (
    id TEXT PRIMARY KEY,
    proyecto TEXT REFERENCES projects(id) ON DELETE CASCADE,
    material TEXT,
    cantidad INT DEFAULT 0,
    estado TEXT
);

-- Almacenes (inventario de materiales)
CREATE TABLE IF NOT EXISTS almacenes (
    id TEXT PRIMARY KEY,
    nombre TEXT,
    ubicacion TEXT,
    capacidad INT DEFAULT 0,
    ocupado INT DEFAULT 0,
    requisicion_id TEXT,
    fecha_recepcion TEXT
);

-- Material en Obra
CREATE TABLE IF NOT EXISTS material_obra (
    id TEXT PRIMARY KEY,
    proyecto TEXT REFERENCES projects(id) ON DELETE CASCADE,
    material TEXT,
    cantidad INT DEFAULT 0,
    ubicacion_obra TEXT,
    requisicion_id TEXT,
    fecha_recepcion TEXT
);

-- Presupuestos
CREATE TABLE IF NOT EXISTS presupuestos (
    id TEXT PRIMARY KEY,
    proyecto TEXT REFERENCES projects(id) ON DELETE CASCADE,
    concepto TEXT,
    importe BIGINT DEFAULT 0,
    fecha TEXT
);

-- Facturas
CREATE TABLE IF NOT EXISTS facturas (
    id TEXT PRIMARY KEY,
    proyecto TEXT,
    presupuesto_id TEXT REFERENCES presupuestos(id) ON DELETE SET NULL,
    proveedor TEXT,
    importe BIGINT DEFAULT 0,
    fecha_emision TEXT,
    pagada BOOLEAN DEFAULT false
);

-- Gastos
CREATE TABLE IF NOT EXISTS gastos (
    id TEXT PRIMARY KEY,
    proyecto TEXT REFERENCES projects(id) ON DELETE CASCADE,
    categoria TEXT,
    importe BIGINT DEFAULT 0,
    fecha TEXT,
    requisicion_id TEXT
);

-- Documentos (contratos, planos, galería)
CREATE TABLE IF NOT EXISTS documentos (
    id TEXT PRIMARY KEY,
    proyecto_id TEXT REFERENCES projects(id) ON DELETE CASCADE,
    tipo TEXT CHECK (tipo IN ('contrato', 'plano', 'galeria')),
    nombre TEXT,
    fecha TEXT,
    url TEXT
);