-- =====================================================
-- PROYECTO: VIVIENDA PERFECTA
-- BASE DE DATOS: vivienda_perfecta_db
-- =====================================================

CREATE DATABASE IF NOT EXISTS vivienda_perfecta_db;
USE vivienda_perfecta_db;

-- 1. CIUDADES
CREATE TABLE ciudades (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL
);

-- 2. AGENCIAS
CREATE TABLE agencias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(20) NOT NULL UNIQUE,
    direccion VARCHAR(200) NOT NULL,
    telefono VARCHAR(30),
    director_agente_id INT NULL
);

-- 3. AGENTES COMERCIALES
CREATE TABLE agentes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nif VARCHAR(30) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,
    apellidos VARCHAR(150) NOT NULL,
    direccion VARCHAR(200),
    fecha_contratacion DATE NOT NULL,
    antiguedad INT DEFAULT 0,
    agencia_id INT NOT NULL,
    FOREIGN KEY (agencia_id) REFERENCES agencias(id)
);

-- RELACIÓN ENTRE AGENCIAS Y SUS DIRECTORES
ALTER TABLE agencias
ADD CONSTRAINT fk_director
FOREIGN KEY (director_agente_id) REFERENCES agentes(id);

-- 4. TELÉFONOS DE AGENTES
CREATE TABLE telefonos_agentes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    agente_id INT NOT NULL,
    telefono VARCHAR(30) NOT NULL,
    FOREIGN KEY (agente_id) REFERENCES agentes(id)
);

-- 5. CLIENTES
CREATE TABLE clientes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    codigo_cliente INT NOT NULL UNIQUE,
    nif VARCHAR(30) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,
    direccion VARCHAR(200),
    telefono VARCHAR(30)
);

-- 6. CLIENTES REGISTRADOS EN AGENCIAS
CREATE TABLE agencia_cliente (
    id INT AUTO_INCREMENT PRIMARY KEY,
    agencia_id INT NOT NULL,
    cliente_id INT NOT NULL,
    agente_id INT NOT NULL,
    fecha_registro DATE NOT NULL,
    UNIQUE(agencia_id, cliente_id),
    FOREIGN KEY (agencia_id) REFERENCES agencias(id),
    FOREIGN KEY (cliente_id) REFERENCES clientes(id),
    FOREIGN KEY (agente_id) REFERENCES agentes(id)
);

-- 7. ZONAS
CREATE TABLE zonas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    ciudad_id INT NOT NULL,
    agencia_id INT NOT NULL,
    FOREIGN KEY (ciudad_id) REFERENCES ciudades(id),
    FOREIGN KEY (agencia_id) REFERENCES agencias(id),
    UNIQUE(ciudad_id, nombre)
);

-- 8. INMUEBLES
CREATE TABLE inmuebles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(30) NOT NULL UNIQUE,
    direccion VARCHAR(200) NOT NULL,
    precio_venta DECIMAL(12,2) NOT NULL,
    tipo ENUM('vivienda','local','finca') NOT NULL,
    estado ENUM('disponible','reservado') DEFAULT 'disponible',
    zona_id INT NOT NULL,
    agencia_id INT NOT NULL,
    propietario_tipo ENUM('agencia','cliente') NOT NULL,
    propietario_agencia_id INT NULL,
    propietario_cliente_id INT NULL,
    fecha_disponibilidad DATE,

    FOREIGN KEY (zona_id) REFERENCES zonas(id),
    FOREIGN KEY (agencia_id) REFERENCES agencias(id),
    FOREIGN KEY (propietario_agencia_id) REFERENCES agencias(id),
    FOREIGN KEY (propietario_cliente_id) REFERENCES clientes(id),

    CHECK (
        (propietario_tipo = 'agencia'
         AND propietario_agencia_id IS NOT NULL
         AND propietario_cliente_id IS NULL)
        OR
        (propietario_tipo = 'cliente'
         AND propietario_cliente_id IS NOT NULL
         AND propietario_agencia_id IS NULL)
    )
);

-- 9. VIVIENDAS
CREATE TABLE viviendas (
    inmueble_id INT PRIMARY KEY,
    superficie DECIMAL(10,2) NOT NULL,
    habitaciones INT NOT NULL,
    banos INT NOT NULL,
    incluye_garaje BOOLEAN DEFAULT FALSE,
    descripcion TEXT,
    FOREIGN KEY (inmueble_id) REFERENCES inmuebles(id)
);

-- 10. LOCALES COMERCIALES
CREATE TABLE locales (
    inmueble_id INT PRIMARY KEY,
    area DECIMAL(10,2) NOT NULL,
    uso_anterior VARCHAR(150),
    FOREIGN KEY (inmueble_id) REFERENCES inmuebles(id)
);

-- 11. FINCAS
CREATE TABLE fincas (
    inmueble_id INT PRIMARY KEY,
    superficie DECIMAL(12,2) NOT NULL,
    urbanizada BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (inmueble_id) REFERENCES inmuebles(id)
);

-- 12. PREFERENCIAS DE CLIENTES
CREATE TABLE preferencias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cliente_id INT NOT NULL,
    numero_secuencia INT NOT NULL,
    tipo_inmueble ENUM('vivienda','local','finca') NOT NULL,
    fecha_adquisicion DATE,
    precio_minimo DECIMAL(12,2),
    precio_maximo DECIMAL(12,2),
    habitaciones INT,
    UNIQUE(cliente_id, numero_secuencia),
    FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);

-- 13. CIUDADES DE INTERÉS
CREATE TABLE preferencias_ciudades (
    preferencia_id INT NOT NULL,
    ciudad_id INT NOT NULL,
    PRIMARY KEY(preferencia_id, ciudad_id),
    FOREIGN KEY (preferencia_id) REFERENCES preferencias(id),
    FOREIGN KEY (ciudad_id) REFERENCES ciudades(id)
);

-- 14. ZONAS DE INTERÉS
CREATE TABLE preferencias_zonas (
    preferencia_id INT NOT NULL,
    zona_id INT NOT NULL,
    PRIMARY KEY(preferencia_id, zona_id),
    FOREIGN KEY (preferencia_id) REFERENCES preferencias(id),
    FOREIGN KEY (zona_id) REFERENCES zonas(id)
);

-- 15. VISITAS
CREATE TABLE visitas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cliente_id INT NOT NULL,
    inmueble_id INT NOT NULL,
    agente_id INT NOT NULL,
    fecha_visita DATETIME NOT NULL,
    duracion_minutos INT NOT NULL,
    FOREIGN KEY (cliente_id) REFERENCES clientes(id),
    FOREIGN KEY (inmueble_id) REFERENCES inmuebles(id),
    FOREIGN KEY (agente_id) REFERENCES agentes(id)
);

-- 16. RESERVAS
CREATE TABLE reservas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cliente_id INT NOT NULL,
    inmueble_id INT NOT NULL,
    fecha_reserva DATETIME NOT NULL,
    senal DECIMAL(12,2) NOT NULL,
    estado ENUM('activa','cancelada') DEFAULT 'activa',
    FOREIGN KEY (cliente_id) REFERENCES clientes(id),
    FOREIGN KEY (inmueble_id) REFERENCES inmuebles(id)
);

-- 17. FACTURACIÓN ANUAL DE AGENTES
CREATE TABLE facturacion_agentes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    agente_id INT NOT NULL,
    anio YEAR NOT NULL,
    cantidad_anual DECIMAL(14,2) DEFAULT 0,
    UNIQUE(agente_id, anio),
    FOREIGN KEY (agente_id) REFERENCES agentes(id)
);

-- 18. USUARIOS Y AUTENTICACIÓN
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    imagen VARCHAR(255) DEFAULT NULL,
    rol ENUM('admin','usuario','moderador')
        NOT NULL DEFAULT 'usuario',
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);