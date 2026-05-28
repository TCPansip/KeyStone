-- =============================================
-- SEED DE DATOS - KEYSTONE ERP
-- =============================================

-- Proyectos
INSERT INTO projects (id, nombre, cliente, fase, estado, presupuesto, coste, fecha_inicio, ubicacion, referencia_catastral) VALUES
('P-001', 'Residencial Los Pinos', 'C-001', 'ejecucion', 'activo', 45000000, 12000000, '2025-01-10', 'Calle Pinar, 12', '1234567AB3456C'),
('P-002', 'Reforma Oficina Centro', 'C-002', 'planificacion', 'activo', 8500000, 500000, '2025-03-01', 'Av. Principal, 45', '2345678BC4567D'),
('P-003', 'Nave Industrial A2', 'C-003', 'cerrado', 'inactivo', 120000000, 115000000, '2024-05-15', 'Polígono Sur, Nave 3', '3456789CD5678E'),
('P-004', 'Edificio Mirador', 'C-004', 'ejecucion', 'activo', 32000000, 21000000, '2025-02-01', 'Calle Alcalá, 100', '4567890DE6789F'),
('P-005', 'Centro Comercial Sur', 'C-005', 'planificacion', 'activo', 250000000, 15000000, '2025-06-01', 'Av. Libertad, 200', '5678901EF7890G');

-- Clientes
INSERT INTO clients (id, nombre, email, telefono, estado_captacion, direccion, nif) VALUES
('C-001', 'Inversiones Sur', 'contacto@isur.com', '600123456', 'compra', 'Calle Falsa 123', 'B12345678'),
('C-002', 'TechCorp S.L.', 'admin@techcorp.es', '611223344', 'intencion', 'Plaza Mayor 1', 'B87654321'),
('C-003', 'María García', 'mgarcia@gmail.com', '622998877', 'interesado', 'Av. Libertad 50', '45678912A'),
('C-004', 'Construcciones Martínez', 'info@cmartinez.es', '600111222', 'compra', 'Calle Río 10', 'B11111111'),
('C-005', 'Promociones Alicante', 'promo@alicante.es', '600222333', 'contacto', 'Av. Costa 5', 'B22222222');

-- Materiales
INSERT INTO materials (id, nombre, familia, unidad, stock, coste, beneficio, ubicacion) VALUES
('MAT-001', 'Cemento Portland 50kg', 'Construcción', 'saco', 150, 850, 25, 'Pasillo A'),
('MAT-002', 'Ladrillo Hueco Doble', 'Construcción', 'individual', 5000, 45, 15, 'Patio Exterior'),
('MAT-003', 'Cable Cobre 2.5mm', 'Electricidad', 'caja', 300, 120, 30, 'Estante 4'),
('MAT-004', 'Pintura Blanca 15L', 'Acabados', 'camion', 24, 4500, 10, 'Pasillo C'),
('MAT-005', 'Arena de Río', 'Construcción', 'camion', 80, 2500, 18, 'Patio Norte');

-- Trabajadores
INSERT INTO trabajadores (id, nombre, puesto, especialidad, telefono, email, activo, coste_diario) VALUES
('TRAB-001', 'Carlos López', 'Oficial 1ª', 'Albañilería', '600111222', 'carlos@keystone.com', true, 12000),
('TRAB-002', 'Ana Martínez', 'Arquitecta Técnica', 'Supervisión', '600333444', 'ana@keystone.com', true, 15000),
('TRAB-003', 'Pedro Sánchez', 'Peón', 'Carga y descarga', '600555666', 'pedro@keystone.com', false, 8000),
('TRAB-004', 'Laura Gómez', 'Electricista', 'Instalaciones eléctricas', '600777888', 'laura@keystone.com', true, 13000),
('TRAB-005', 'Miguel Ángel Ruiz', 'Fontanero', 'Fontanería y calefacción', '600999000', 'miguel@keystone.com', true, 12500);

-- Tareas
INSERT INTO tareas (id, proyecto_id, descripcion, tipo, fase, fecha_inicio, fecha_fin, duracion_dias, estado, responsable, dependencias) VALUES
('TAR-001', 'P-001', 'Cimentación', 'planificacion', 'planificacion', '2025-01-15', '2025-02-15', 10, 'completada', 'TRAB-001', '{}'),
('TAR-002', 'P-001', 'Estructura metálica', 'ejecucion', 'ejecucion', '2025-02-16', '2025-03-10', 20, 'en_progreso', 'TRAB-004', '{"TAR-001"}'),
('TAR-003', 'P-002', 'Demolición', 'planificacion', 'planificacion', '2025-03-01', '2025-03-15', 5, 'pendiente', 'TRAB-003', '{}'),
('TAR-004', 'P-004', 'Instalación eléctrica', 'ejecucion', 'ejecucion', '2025-03-20', '2025-04-10', 15, 'pendiente', 'TRAB-004', '{"TAR-003"}'),
('TAR-005', 'P-005', 'Movimiento de tierras', 'planificacion', 'planificacion', '2025-06-01', '2025-06-20', 30, 'pendiente', 'TRAB-005', '{}');

-- Partes de Trabajo
INSERT INTO partes_trabajo (id, tarea_id, proyecto, fecha_inicio, descripcion, tipo_duracion, trabajadores) VALUES
('PT-001', 'TAR-001', 'P-001', '2025-01-20', 'Cimentación', 'semanal', '{"TRAB-001","TRAB-003"}'),
('PT-002', 'TAR-003', 'P-002', '2025-03-10', 'Demolición', 'diario', '{"TRAB-003"}'),
('PT-003', 'TAR-002', 'P-001', '2025-03-01', 'Estructura metálica', 'mensual', '{"TRAB-004","TRAB-005"}'),
('PT-004', 'TAR-001', 'P-001', '2025-02-01', 'Impermeabilización', 'diario', '{"TRAB-001"}'),
('PT-005', 'TAR-005', 'P-005', '2025-06-15', 'Movimiento tierras', 'mensual', '{"TRAB-002","TRAB-004"}');

-- Requisiciones
INSERT INTO requisiciones (id, proyecto, material, cantidad, estado) VALUES
('REQ-001', 'P-001', 'MAT-001', 20, 'aprobada'),
('REQ-002', 'P-002', 'MAT-003', 100, 'pendiente'),
('REQ-003', 'P-004', 'MAT-002', 2000, 'aprobada'),
('REQ-004', 'P-005', 'MAT-004', 8, 'pendiente'),
('REQ-005', 'P-001', 'MAT-005', 10, 'aprobada');

-- Almacenes
INSERT INTO almacenes (id, nombre, ubicacion, capacidad, ocupado, requisicion_id, fecha_recepcion) VALUES
('ALM-001', 'Almacén Central', 'Calle Principal 1', 1000, 750, 'REQ-001', '2025-02-01'),
('ALM-002', 'Almacén Norte', 'Av. Industrial 22', 500, 200, 'REQ-003', '2025-03-15'),
('ALM-003', 'Almacén Sur', 'Polígono Sur, Nave 1', 800, 600, 'REQ-005', '2025-01-25'),
('ALM-004', 'Almacén Oeste', 'Calle Río 45', 300, 150, 'REQ-002', '2025-03-20'),
('ALM-005', 'Almacén Este', 'Av. Levante 12', 600, 350, 'REQ-004', '2025-06-10');

-- Material en Obra
INSERT INTO material_obra (id, proyecto, material, cantidad, ubicacion_obra, requisicion_id, fecha_recepcion) VALUES
('MO-001', 'P-001', 'MAT-002', 2000, 'Zona A', 'REQ-001', '2025-01-20'),
('MO-002', 'P-002', 'MAT-003', 150, 'Planta 1', 'REQ-002', '2025-03-18'),
('MO-003', 'P-004', 'MAT-001', 40, 'Zona B', 'REQ-003', '2025-03-10'),
('MO-004', 'P-005', 'MAT-004', 5, 'Interiores', 'REQ-004', '2025-06-05'),
('MO-005', 'P-001', 'MAT-005', 8, 'Patio', 'REQ-005', '2025-01-22');

-- Presupuestos
INSERT INTO presupuestos (id, proyecto, concepto, importe, fecha) VALUES
('PRE-001', 'P-001', 'Materiales', 12000000, '2025-01-05'),
('PRE-002', 'P-002', 'Mano de obra', 2500000, '2025-02-01'),
('PRE-003', 'P-004', 'Subcontratistas', 8000000, '2025-03-10'),
('PRE-004', 'P-005', 'Alquiler maquinaria', 4500000, '2025-04-01'),
('PRE-005', 'P-001', 'Transporte', 800000, '2025-01-10');

-- Facturas
INSERT INTO facturas (id, proyecto, presupuesto_id, proveedor, importe, fecha_emision, pagada) VALUES
('FAC-001', 'P-001', 'PRE-001', 'Materiales S.A.', 3500000, '2025-02-01', true),
('FAC-002', 'P-002', 'PRE-002', 'Electricidad del Sur', 1200000, '2025-03-15', false),
('FAC-003', 'P-004', 'PRE-003', 'Panel SIP Spain', 6800000, '2025-04-20', true),
('FAC-004', 'P-005', 'PRE-004', 'Aluminios Ligeros', 1800000, '2025-05-01', false),
('FAC-005', 'P-001', 'PRE-005', 'Morteros del Sur', 420000, '2025-03-01', true);

-- Gastos
INSERT INTO gastos (id, proyecto, categoria, importe, fecha, requisicion_id) VALUES
('GAS-001', 'P-001', 'Personal', 2800000, '2025-01-20', 'REQ-001'),
('GAS-002', 'P-002', 'Seguros', 150000, '2025-02-15', 'REQ-002'),
('GAS-003', 'P-004', 'Alquiler equipos', 800000, '2025-03-01', 'REQ-003'),
('GAS-004', 'P-005', 'Combustible', 450000, '2025-04-10', 'REQ-004'),
('GAS-005', 'P-001', 'Vigilancia', 600000, '2025-02-01', 'REQ-005');

-- Documentos
INSERT INTO documentos (id, proyecto_id, tipo, nombre, fecha, url) VALUES
('DOC-001', 'P-001', 'contrato', 'Contrato principal.pdf', '2025-01-02', '#'),
('DOC-002', 'P-001', 'plano', 'Plano cimentación.png', '2025-01-05', '#'),
('DOC-003', 'P-002', 'contrato', 'Contrato reforma.pdf', '2025-02-20', '#'),
('DOC-004', 'P-004', 'galeria', 'Foto obra 1.jpg', '2025-02-10', '#'),
('DOC-005', 'P-005', 'plano', 'Plano general.png', '2025-05-01', '#');