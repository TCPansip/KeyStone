-- =============================================
-- Nuke - Elimina todos los datos
-- =============================================

-- Eliminar datos respetando FK
DELETE FROM documentos;
DELETE FROM facturas;
DELETE FROM gastos;
DELETE FROM material_obra;
DELETE FROM presupuestos;
DELETE FROM requisiciones;
DELETE FROM almacenes;
DELETE FROM partes_trabajo;
DELETE FROM tareas;
DELETE FROM materials;
DELETE FROM trabajadores;
DELETE FROM clients;
DELETE FROM projects;

-- Si además quieres reiniciar las tablas (opcional):
-- DROP TABLE IF EXISTS documentos, facturas, gastos, material_obra, presupuestos, requisiciones, almacenes, partes_trabajo, tareas, materials, trabajadores, clients, projects CASCADE;