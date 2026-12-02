
USE vivienda_perfecta_db;

-- 1. CIUDADES
INSERT INTO ciudades (nombre) VALUES
('Pereira'),
('Dosquebradas'),
('Armenia'),
('Manizales'),
('Cali');

-- 2. AGENCIAS
INSERT INTO agencias
(codigo, direccion, telefono)
VALUES
('AG001', 'Calle 20 # 8-30', '6063400001'),
('AG002', 'Carrera 15 # 12-40', '6063400002');

-- 3. AGENTES COMERCIALES
INSERT INTO agentes
(nif, nombre, apellidos, direccion,
 fecha_contratacion, antiguedad, agencia_id)
VALUES
('100100100', 'Carlos', 'Ramírez López',
 'Pereira', '2024-01-10', 2, 1),
('100200200', 'María', 'Gómez Torres',
 'Dosquebradas', '2023-05-15', 3, 1),
('100300300', 'Andrés', 'Pérez Díaz',
 'Armenia', '2025-02-01', 1, 2);

-- 4. ASIGNAR DIRECTORES
UPDATE agencias
SET director_agente_id = 1
WHERE id = 1;

UPDATE agencias
SET director_agente_id = 3
WHERE id = 2;

-- 5. TELÉFONOS DE AGENTES
INSERT INTO telefonos_agentes (agente_id, telefono)
VALUES
(1, '3001112233'),
(1, '3101112233'),
(2, '3002223344'),
(3, '3003334455');

-- 6. CLIENTES
INSERT INTO clientes
(codigo_cliente, nif, nombre, direccion, telefono)
VALUES
(1, 'CC10001', 'Laura Martínez', 'Pereira', '3001110001'),
(2, 'CC10002', 'Juan Rodríguez', 'Armenia', '3001110002'),
(3, 'CC10003', 'Ana López', 'Cali', '3001110003');

-- 7. CLIENTES REGISTRADOS EN AGENCIAS
INSERT INTO agencia_cliente
(agencia_id, cliente_id, agente_id, fecha_registro)
VALUES
(1, 1, 1, '2026-01-10'),
(1, 2, 2, '2026-01-12'),
(2, 1, 3, '2026-01-15'),
(2, 3, 3, '2026-01-20');

-- 8. ZONAS
INSERT INTO zonas (nombre, ciudad_id, agencia_id)
VALUES
('Centro', 1, 1),
('Pinares', 1, 1),
('La Pradera', 2, 1),
('Centro', 3, 2);

-- 9. INMUEBLES
INSERT INTO inmuebles
(codigo, direccion, precio_venta, tipo, estado,
 zona_id, agencia_id, propietario_tipo,
 propietario_agencia_id, propietario_cliente_id)
VALUES
('INM001', 'Calle 10 Pereira', 250000000,
 'vivienda', 'disponible', 1, 1, 'agencia', 1, NULL),

('INM002', 'Carrera 7 Pereira', 350000000,
 'vivienda', 'disponible', 2, 1, 'cliente', NULL, 1),

('INM003', 'Centro Armenia', 180000000,
 'local', 'disponible', 4, 2, 'agencia', 2, NULL);

-- 10. VIVIENDAS
INSERT INTO viviendas
(inmueble_id, superficie, habitaciones, banos,
 incluye_garaje, descripcion)
VALUES
(1, 120, 3, 2, TRUE, 'Casa familiar'),
(2, 160, 4, 3, TRUE, 'Casa de dos pisos');

-- 11. LOCALES COMERCIALES
INSERT INTO locales
(inmueble_id, area, uso_anterior)
VALUES
(3, 75, 'Comercio de ropa');

-- 12. PREFERENCIAS DE CLIENTES
INSERT INTO preferencias
(cliente_id, numero_secuencia, tipo_inmueble,
 fecha_adquisicion, precio_minimo, precio_maximo, habitaciones)
VALUES
(1, 1, 'vivienda', '2027-01-01', 200000000, 400000000, 3),
(2, 1, 'local', '2027-02-01', 100000000, 250000000, NULL);

-- 13. CIUDADES DE INTERÉS
INSERT INTO preferencias_ciudades VALUES
(1, 1),
(1, 2),
(2, 3);

-- 14. ZONAS DE INTERÉS
INSERT INTO preferencias_zonas VALUES
(1, 1),
(1, 2),
(2, 4);

-- 15. VISITAS
INSERT INTO visitas
(cliente_id, inmueble_id, agente_id,
 fecha_visita, duracion_minutos)
VALUES
(1, 1, 1, '2026-11-20 10:00:00', 45),
(2, 3, 3, '2026-11-21 14:00:00', 30);

-- 16. RESERVAS
INSERT INTO reservas
(cliente_id, inmueble_id, fecha_reserva, senal)
VALUES
(1, 2, '2026-11-22 09:00:00', 5000000);

-- 17. ACTUALIZAR ESTADO DEL INMUEBLE RESERVADO
UPDATE inmuebles
SET estado = 'reservado'
WHERE id = 2;

-- 18. FACTURACIÓN ANUAL DE AGENTES
INSERT INTO facturacion_agentes
(agente_id, anio, cantidad_anual)
VALUES
(1, 2026, 50000000),
(2, 2026, 35000000),
(3, 2026, 42000000);
