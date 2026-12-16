-- ============================================================================
-- BASE DE DATOS: mecanico_db
-- ============================================================================
IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = 'mecanico_db')
BEGIN
    CREATE DATABASE mecanico_db;
END
GO

USE mecanico_db;
GO

-- ============================================================================
-- LIMPIEZA PREVIA DE TABLAS (En orden inverso a sus relaciones)
-- ============================================================================
DROP TABLE IF EXISTS repuesto;
DROP TABLE IF EXISTS categoria_repuesto;
DROP TABLE IF EXISTS trabajos_galeria;
DROP TABLE IF EXISTS solicitudes_cita;
DROP TABLE IF EXISTS testimonios;
DROP TABLE IF EXISTS servicios;
DROP TABLE IF EXISTS categorias_servicio;
DROP TABLE IF EXISTS mecanicos;
GO


-- ============================================================================
-- SECCIÓN 1: CREACIÓN DE TABLAS (De mayor a menor prioridad operativa)
-- ============================================================================

-- =============================================
-- 1.1 CATEGORÍAS DE SERVICIOS
-- =============================================
CREATE TABLE categorias_servicio (
    id INT IDENTITY(1,1) CONSTRAINT PK_categorias PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL CONSTRAINT UQ_categorias_nombre UNIQUE,
    descripcion VARCHAR(255) NULL,
    activo BIT NOT NULL DEFAULT 1
);
GO

-- =============================================
-- 1.2 SERVICIOS OFRECIDOS
-- =============================================
CREATE TABLE servicios (
    id INT IDENTITY(1,1) CONSTRAINT PK_servicios PRIMARY KEY,
    categoria_id INT NULL,
    nombre VARCHAR(100) NOT NULL,
    descripcion VARCHAR(MAX) NULL,
    precio_base DECIMAL(10, 2) NOT NULL CONSTRAINT CHK_servicios_precio CHECK (precio_base >= 0),
    precio_oferta DECIMAL(10, 2) NULL,
    imagen_url VARCHAR(255) NULL,
    activo BIT NOT NULL DEFAULT 1,

    CONSTRAINT FK_servicios_categorias FOREIGN KEY (categoria_id)
        REFERENCES categorias_servicio(id) ON DELETE SET NULL
);
GO

-- =============================================
-- 1.3 CATEGORÍAS DE REPUESTOS
-- =============================================
CREATE TABLE categoria_repuesto (
    id_categoria INT IDENTITY(1,1) PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion VARCHAR(255) NULL,
    estado BIT NOT NULL DEFAULT 1
);
GO

-- =============================================
-- 1.4 REPUESTOS (Catálogo)
-- =============================================
CREATE TABLE repuesto (
    id_repuesto INT IDENTITY(1,1) PRIMARY KEY,
    id_categoria INT NOT NULL,
    nombre VARCHAR(150) NOT NULL,
    marca_repuesto VARCHAR(100) NULL,
    compatibilidad VARCHAR(200) NULL,
    codigo_referencia VARCHAR(80) NULL,
    descripcion VARCHAR(500) NULL,
    imagen_url VARCHAR(300) NULL,
    en_stock BIT NOT NULL DEFAULT 1,
    precio_referencial DECIMAL(10, 2) NULL,
    estado BIT NOT NULL DEFAULT 1,
    fecha_registro DATETIME NOT NULL DEFAULT GETDATE(),

    CONSTRAINT FK_repuesto_categoria FOREIGN KEY (id_categoria)
        REFERENCES categoria_repuesto(id_categoria)
);
GO

-- =============================================
-- 1.5 SOLICITUDES DE CITAS Y COTIZACIONES
-- =============================================
CREATE TABLE solicitudes_cita (
    id INT IDENTITY(1,1) CONSTRAINT PK_solicitudes PRIMARY KEY,
    nombre_cliente NVARCHAR(100) NOT NULL,
    telefono VARCHAR(20) NOT NULL,
    mensaje NVARCHAR(MAX) NOT NULL,
    placa VARCHAR(15) NULL,
    vehiculo_info NVARCHAR(100) NULL,
    estado VARCHAR(20) NOT NULL DEFAULT 'pendiente'
        CONSTRAINT CHK_citas_estado CHECK (estado IN ('pendiente', 'contactado', 'confirmado', 'cancelado', 'finalizado')),
    created_at DATETIME2 NOT NULL DEFAULT GETDATE()
);
GO

-- =============================================
-- 1.6 EQUIPO DE MECÁNICOS ("Nosotros")
-- =============================================
CREATE TABLE mecanicos (
    id INT IDENTITY(1,1) CONSTRAINT PK_mecanicos PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    especialidad VARCHAR(100) NOT NULL,
    experiencia_anios INT NULL CONSTRAINT CHK_mecanicos_exp CHECK (experiencia_anios >= 0),
    descripcion VARCHAR(MAX) NOT NULL,
    foto_url VARCHAR(255) NULL,
    activo BIT NOT NULL DEFAULT 1
);
GO

-- =============================================
-- 1.7 GALERÍA DE TRABAJOS REALIZADOS (Antes y Después)
-- =============================================
CREATE TABLE trabajos_galeria (
    id INT IDENTITY(1,1) CONSTRAINT PK_galeria PRIMARY KEY,
    servicio_id INT NULL,
    titulo VARCHAR(100) NOT NULL,
    descripcion VARCHAR(MAX) NULL,
    imagen_antes_url VARCHAR(255) NULL,
    imagen_despues_url VARCHAR(255) NULL,
    created_at DATETIME2 NOT NULL DEFAULT GETDATE(),

    CONSTRAINT FK_galeria_servicios FOREIGN KEY (servicio_id)
        REFERENCES servicios(id) ON DELETE SET NULL
);
GO

-- =============================================
-- 1.8 TESTIMONIOS Y RESEÑAS DE CLIENTES
-- =============================================
CREATE TABLE testimonios (
    id INT IDENTITY(1,1) CONSTRAINT PK_testimonios PRIMARY KEY,
    nombre_cliente VARCHAR(100) NOT NULL,
    vehiculo VARCHAR(100) NULL,
    calificacion TINYINT NULL CONSTRAINT CHK_testimonios_calificacion CHECK (calificacion BETWEEN 1 AND 5),
    comentario VARCHAR(MAX) NOT NULL,
    esta_publicado BIT NOT NULL DEFAULT 0,
    created_at DATETIME2 NOT NULL DEFAULT GETDATE()
);
GO


-- ============================================================================
-- SECCIÓN 2: INSERCIÓN DE DATOS INICIALES
-- ============================================================================

-- =============================================
-- 2.1 RELLENAR CATEGORÍAS DE SERVICIOS
-- =============================================
INSERT INTO categorias_servicio (nombre, descripcion, activo)
VALUES
(
    N'Mantenimiento Preventivo',
    N'Cambio de aceite y filtros, afinamiento electrónico, revisión de niveles y mantenimiento por kilometraje.',
    1
),
(
    N'Frenos, Dirección y Suspensión',
    N'Cambio de pastillas y discos, rectificado, amortiguadores, terminales, rótulas y alineamiento.',
    1
),
(
    N'Reparación de Motor',
    N'Ajuste y reparación general de motor, cambio de kit de distribución, empaques y sistema de enfriamiento.',
    1
),
(
    N'Transmisión y Embrague',
    N'Cambio de kit de embrague, mantenimiento de caja mecánica y automática, palieres y diferenciales.',
    1
),
(
    N'Sistema Eléctrico y Baterías',
    N'Revisión y reparación de alternadores, arrancadores, cableado, luces y carga de batería.',
    1
);
GO

-- =============================================
-- 2.2 RELLENAR SERVICIOS
-- =============================================
INSERT INTO servicios (categoria_id, nombre, descripcion, precio_base, imagen_url, activo)
VALUES
-- 1. Mantenimiento Preventivo
(
    1,
    N'Cambio de Aceite y Filtro',
    N'Cambio de aceite sintético o semisintético, reemplazo de filtro de aceite y revisión de niveles y 15 puntos de seguridad.',
    20.00,
    '/images_categoria/cambio-aceite.jpg',
    1
),
(
    1,
    N'Afinamiento Electrónico Completo',
    N'Limpieza de inyectores por ultrasonido, cambio de bujías, limpieza de cuerpo de aceleración y filtro de aire.',
    55.00,
    '/images_categoria/afinamiento.jpg',
    1
),
-- 2. Frenos, Dirección y Suspensión
(
    2,
    N'Cambio de Pastillas y Rectificado de Discos',
    N'Reemplazo de pastillas delanteras o posteriores, rectificado de discos y purga del líquido de frenos.',
    35.00,
    '/images_categoria/frenos.jpg',
    1
),
(
    2,
    N'Mantenimiento de Suspensión y Dirección',
    N'Revisión y cambio de amortiguadores, rótulas, terminales de dirección, bujes y alineamiento.',
    40.00,
    '/images_categoria/suspension.jpg',
    1
),
-- 3. Reparación de Motor
(
    3,
    N'Cambio de Kit de Distribución',
    N'Reemplazo de faja o cadena de distribución, templadores, rodajes y bomba de agua.',
    90.00,
    '/images_categoria/distribucion.jpg',
    1
),
(
    3,
    N'Reparación General de Motor',
    N'Desmontaje, rectificación de culata y monoblock, cambio de anillos, metales, empaques y retenes.',
    450.00,
    '/images_categoria/reparacion-motor.jpg',
    1
),
-- 4. Transmisión y Embrague
(
    4,
    N'Cambio de Kit de Embrague',
    N'Reemplazo de disco, plato presor, collarín hidráulico o mecánico y rectificado de volante.',
    90.00,
    '/images_categoria/embrague.jpg',
    1
),
(
    4,
    N'Mantenimiento de Caja de Cambios',
    N'Cambio de aceite de transmisión mecánica o ATF para caja automática y revisión de palieres y retenes.',
    35.00,
    '/images_categoria/transmision.jpg',
    1
),
-- 5. Sistema Eléctrico y Baterías
(
    5,
    N'Reparación de Alternador y Arrancador',
    N'Desmontaje, cambio de carbones, regulador de voltaje, rodamientos y prueba en banco.',
    40.00,
    '/images_categoria/alternador.jpg',
    1
),
(
    5,
    N'Diagnóstico Eléctrico y Cambio de Batería',
    N'Prueba de carga del sistema eléctrico, detección de fugas de corriente e instalación de batería nueva.',
    20.00,
    '/images_categoria/sistema-electrico.jpg',
    1
);
GO

-- =============================================
-- 2.3 RELLENAR CATEGORÍAS DE REPUESTOS
-- =============================================
INSERT INTO categoria_repuesto (nombre, descripcion)
VALUES
    ('Frenos', 'Pastillas, discos, zapatas, bombas y líquidos de freno'),
    ('Filtros y Aceites', 'Filtros de aceite, aire, combustible, cabina y lubricantes'),
    ('Motor y Encendido', 'Bujías, bobinas, fajas de distribución, bombas de agua y empaques'),
    ('Suspensión y Dirección', 'Amortiguadores, terminales, rótulas, trapecios y palieres'),
    ('Sistema Eléctrico', 'Baterías, alternadores, arrancadores, sensores y focos');
GO

-- =============================================
-- 2.4 RELLENAR REPUESTOS (Toyota, Nissan, Mitsubishi)
-- =============================================
INSERT INTO repuesto (
    id_categoria,
    nombre,
    marca_repuesto,
    compatibilidad,
    codigo_referencia,
    descripcion,
    imagen_url,
    en_stock,
    precio_referencial
)
VALUES
    -- TOYOTA
    (1, 'Pastillas de Freno Delanteras Cerámicas', 'Toyota', 'Toyota Yaris / Etios / Corolla (2014-2022)', 'TOY-04465-YAR', 'Frenado silencioso y mayor durabilidad.', 'pastillas-toyota.jpg', 1, NULL),
    (4, 'Amortiguador Delantero a Gas', 'Toyota', 'Toyota Hilux 4x2 / 4x4 (2016-2023)', 'TOY-48510-HIL', 'Estabilidad y absorción de impactos en ruta y trocha.', 'amortiguador-toyota.jpg', 1, NULL),
    (3, 'Kit de 4 Bujías de Iridio', 'Toyota', 'Toyota RAV4 / Corolla / Avanza', 'TOY-90919-BUJ', 'Encendido rápido y óptimo consumo de combustible.', 'bujias-toyota.jpg', 1, NULL),
    (2, 'Filtro de Aceite Original + Empaque', 'Toyota', 'Toyota Yaris / Hilux / Fortuner', 'TOY-90915-FIL', 'Filtrado de alta eficiencia para protección del motor.', 'filtro-toyota.jpg', 1, NULL),

    -- NISSAN
    (1, 'Discos de Freno Ventilados (Par)', 'Nissan', 'Nissan Sentra B17 / Versa (2013-2021)', 'NIS-40206-SEN', 'Disipación rápida de calor y frenado uniforme.', 'discos-nissan.jpg', 1, NULL),
    (4, 'Terminal de Dirección Exterior', 'Nissan', 'Nissan Versa / March / Tiida', 'NIS-48520-VER', 'Precisión en la dirección y ajuste OEM.', 'terminal-nissan.jpg', 1, NULL),
    (3, 'Bobina de Encendido Individual', 'Nissan', 'Nissan X-Trail / Qashqai / Sentra 2.0', 'NIS-22448-XTR', 'Chispa estable y respuesta inmediata del motor.', 'bobina-nissan.jpg', 1, NULL),
    (2, 'Kit Filtro de Aire y Cabina', 'Nissan', 'Nissan Frontier NP300 / Navara', 'NIS-16546-NP3', 'Protección contra polvo para motor e interior.', 'filtros-nissan.jpg', 1, NULL),

    -- MITSUBISHI
    (1, 'Pastillas de Freno Posteriores', 'Mitsubishi', 'Mitsubishi ASX / Outlander / Lancer', 'MIT-4605A-ASX', 'Compuesto de alta resistencia al desgaste.', 'pastillas-mitsubishi.jpg', 1, NULL),
    (4, 'Rótula de Suspensión Inferior', 'Mitsubishi', 'Mitsubishi L200 / Montero Sport (2015-2023)', 'MIT-4013A-L20', 'Soporte reforzado para trabajo pesado.', 'rotula-mitsubishi.jpg', 1, NULL),
    (3, 'Kit de Faja de Distribución + Templador', 'Mitsubishi', 'Mitsubishi L200 Diésel / Montero', 'MIT-1145A-DIS', 'Sincronización exacta y larga vida útil.', 'distribucion-mitsubishi.jpg', 1, NULL),
    (2, 'Filtro de Combustible Diésel', 'Mitsubishi', 'Mitsubishi L200 2.4 / 2.5 DI-D', 'MIT-1770A-COM', 'Retención de impurezas y agua en el sistema de inyección.', 'filtro-mitsubishi.jpg', 1, NULL);
GO

-- =============================================
-- 2.5 RELLENAR SOLICITUDES DE CITA DE PRUEBA
-- =============================================
INSERT INTO solicitudes_cita (nombre_cliente, telefono, mensaje, placa, vehiculo_info)
VALUES
(
    N'Carlos Mendoza',
    '987654321',
    N'Hola, quisiera cotizar cambio de aceite y filtros para un Toyota Yaris 2018.',
    NULL,
    N'Toyota Yaris 2018'
),
(
    N'María Fernanda Quispe',
    '945123890',
    N'El auto hace un ruido al frenar en las llantas delanteras, ¿tienen disponibilidad mañana?',
    'ABC-452',
    N'Kia Rio 2019'
);
GO

-- =============================================
-- 2.6 RELLENAR EQUIPO DE MECÁNICOS
-- =============================================
INSERT INTO mecanicos (nombre, especialidad, experiencia_anios, descripcion, foto_url, activo)
VALUES
(
    'Cerna',
    'Mecánica General Integral, Motores y Diagnóstico Electrónico',
    20,
    'Con más de 20 años de trayectoria en el rubro automotriz, Cerna lidera cada servicio con diagnóstico preciso, repuestos de calidad y total transparencia. Especialista en reparación de motores, frenos, suspensión, dirección, sistema eléctrico y mantenimiento preventivo para vehículos livianos y camionetas.',
    'mecanico-cerna.jpg',
    1
);
GO

-- =============================================
-- 2.7 RELLENAR GALERÍA DE TRABAJOS REALIZADOS
-- =============================================
INSERT INTO trabajos_galeria (servicio_id, titulo, descripcion, imagen_antes_url, imagen_despues_url)
VALUES
(
    3,
    'Rectificado de discos y cambio de pastillas — Toyota Yaris',
    'El vehículo ingresó con vibración al frenar y desgaste irregular. Se rectificaron ambos discos delanteros, se limpiaron mordazas y se instalaron pastillas cerámicas nuevas.',
    '/images_galeria/frenos-antes.jpg',
    '/images_galeria/frenos-despues.jpg'
),
(
    2,
    'Limpieza de inyectores y cuerpo de aceleración — Hyundai Elantra',
    'Presentaba pérdida de potencia y consumo elevado de combustible. Se realizó limpieza por ultrasonido, calibración electrónica y cambio de bujías.',
    '/images_galeria/afinamiento-antes.jpg',
    '/images_galeria/afinamiento-despues.jpg'
),
(
    1,
    'Mantenimiento preventivo 10,000 km — Mitsubishi ASX',
    'Drenaje completo de aceite degradado, reemplazo de filtro de aceite y aire original, más revisión de niveles y escaneo preventivo.',
    '/images_galeria/aceite-antes.jpg',
    '/images_galeria/aceite-despues.jpg'
),
(
    4,
    'Cambio de amortiguadores, bocinas y terminales — Hyundai Tucson',
    'Ingresó por golpes secos al pasar baches e inestabilidad en curva. Se reemplazaron amortiguadores delanteros con fuga, bocinas de trapecio rajadas, rótulas y bieletas, finalizando con ajuste de torque y alineamiento.',
    '/images_galeria/suspension-antes.jpg',
    '/images_galeria/suspension-despues.jpg'
),
(
    7,
    'Cambio de kit de embrague y rectificado de volante — Mitsubishi L200',
    'El vehículo presentaba patinaje en subidas y pedal endurecido. Se desmontó la caja de cambios, se rectificó el volante, se instaló disco, plato opresor y collarín nuevo junto con cambio de aceite de caja y purgado hidráulico.',
    '/images_galeria/embrague-antes.jpg',
    '/images_galeria/embrague-despues.jpg'
);
GO

-- =============================================
-- 2.8 RELLENAR TESTIMONIOS
-- =============================================
INSERT INTO testimonios (nombre_cliente, vehiculo, calificacion, comentario, esta_publicado)
VALUES
(
    'Marco Mallqui',
    'Toyota Yaris 2018',
    5,
    'Excelente atención del maestro Cerna. Llevé mi auto por un ruido en la suspensión delantera y encontró el problema al instante sin hacerme gastar de más. Quedó como nuevo.',
    1
),
(
    'Mariana Quispe',
    'Hyundai Tucson 2020',
    5,
    'Muy recomendable. Me explicaron con detalle qué piezas estaban desgastadas antes de cambiarlas y cumplieron con la hora de entrega. Da mucha confianza dejar el carro aquí.',
    1
),
(
    'Jorge Luis Paredes',
    'Kia Rio 2017',
    5,
    'Hice el afinamiento completo y mantenimiento de frenos. Se nota la experiencia de años que tienen en el taller; el motor quedó mucho más parejo y económico.',
    1
),
(
    'Roberto Salazar',
    'Nissan Sentra 2016',
    5,
    'Había pasado por dos talleres por una falla eléctrica que nadie daba con el clavo. Aquí lo diagnosticaron con escáner y lo solucionaron el mismo día. 100% garantizado.',
    1
);
GO


-- ============================================================================
-- SECCIÓN 3: PROCEDIMIENTOS ALMACENADOS
-- ============================================================================

-- =============================================
-- 3.1 PROCEDIMIENTOS: categorias_servicio
-- =============================================
CREATE OR ALTER PROCEDURE sp_categorias_crear
    @nombre VARCHAR(50),
    @descripcion VARCHAR(255)
AS
BEGIN
    SET NOCOUNT ON;
    INSERT INTO categorias_servicio (nombre, descripcion)
    VALUES (@nombre, @descripcion);

    SELECT SCOPE_IDENTITY() AS id;
END;
GO

CREATE OR ALTER PROCEDURE sp_categorias_obtener
    @id INT = NULL
AS
BEGIN
    SET NOCOUNT ON;
    IF @id IS NULL
        SELECT id, nombre, descripcion, activo FROM categorias_servicio WHERE activo = 1;
    ELSE
        SELECT id, nombre, descripcion, activo FROM categorias_servicio WHERE id = @id AND activo = 1;
END;
GO

CREATE OR ALTER PROCEDURE sp_categorias_actualizar
    @id INT,
    @nombre VARCHAR(50),
    @descripcion VARCHAR(255),
    @activo BIT = 1
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE categorias_servicio
    SET nombre = @nombre,
        descripcion = @descripcion,
        activo = @activo
    WHERE id = @id;
END;
GO

CREATE OR ALTER PROCEDURE sp_categorias_eliminar
    @id INT
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE categorias_servicio SET activo = 0 WHERE id = @id;
END;
GO

-- =============================================
-- 3.2 PROCEDIMIENTOS: servicios
-- =============================================
CREATE OR ALTER PROCEDURE sp_servicios_crear
    @categoria_id INT,
    @nombre VARCHAR(100),
    @descripcion VARCHAR(MAX),
    @precio_base DECIMAL(10, 2),
    @imagen_url VARCHAR(255) = NULL
AS
BEGIN
    SET NOCOUNT ON;
    INSERT INTO servicios (categoria_id, nombre, descripcion, precio_base, imagen_url)
    VALUES (@categoria_id, @nombre, @descripcion, @precio_base, @imagen_url);

    SELECT SCOPE_IDENTITY() AS id;
END;
GO

CREATE OR ALTER PROCEDURE sp_servicios_obtener
    @id INT = NULL
AS
BEGIN
    SET NOCOUNT ON;
    IF @id IS NULL
    BEGIN
        SELECT
            s.id, s.nombre, s.descripcion, s.precio_base, s.imagen_url, s.activo,
            c.id AS categoria_id, c.nombre AS categoria_nombre, s.precio_oferta
        FROM servicios s
        LEFT JOIN categorias_servicio c ON s.categoria_id = c.id
        WHERE s.activo = 1;
    END
    ELSE
    BEGIN
        SELECT
            s.id, s.nombre, s.descripcion, s.precio_base, s.imagen_url, s.activo,
            c.id AS categoria_id, c.nombre AS categoria_nombre, s.precio_oferta
        FROM servicios s
        LEFT JOIN categorias_servicio c ON s.categoria_id = c.id
        WHERE s.id = @id AND s.activo = 1;
    END
END;
GO

CREATE OR ALTER PROCEDURE sp_servicios_actualizar
    @id INT,
    @categoria_id INT,
    @nombre VARCHAR(100),
    @descripcion VARCHAR(MAX),
    @precio_base DECIMAL(10, 2),
    @imagen_url VARCHAR(255) = NULL,
    @activo BIT = 1,
    @precio_oferta DECIMAL(10, 2) = NULL
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE servicios
    SET categoria_id = @categoria_id,
        nombre = @nombre,
        descripcion = @descripcion,
        precio_base = @precio_base,
        precio_oferta = @precio_oferta,
        imagen_url = @imagen_url,
        activo = @activo
    WHERE id = @id;
END;
GO

CREATE OR ALTER PROCEDURE sp_servicios_eliminar
    @id INT
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE servicios SET activo = 0 WHERE id = @id;
END;
GO

-- =============================================
-- 3.3 PROCEDIMIENTOS: categoria_repuesto
-- =============================================
CREATE OR ALTER PROCEDURE sp_categoria_repuesto_actualizar
    @id_categoria INT,
    @nombre VARCHAR(100),
    @descripcion VARCHAR(255) = NULL,
    @estado BIT = 1
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE categoria_repuesto
    SET nombre = @nombre,
        descripcion = @descripcion,
        estado = @estado
    WHERE id_categoria = @id_categoria;
END;
GO

CREATE OR ALTER PROCEDURE sp_categoria_repuesto_eliminar
    @id_categoria INT
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE categoria_repuesto SET estado = 0 WHERE id_categoria = @id_categoria;
END;
GO

-- =============================================
-- 3.4 PROCEDIMIENTOS: repuesto
-- =============================================
CREATE OR ALTER PROCEDURE sp_repuestos_obtener
    @id INT = NULL
AS
BEGIN
    SET NOCOUNT ON;

    SELECT
        r.id_repuesto,
        r.id_categoria,
        c.nombre AS categoria_nombre,
        r.nombre,
        r.marca_repuesto,
        r.compatibilidad,
        r.codigo_referencia,
        r.descripcion,
        r.imagen_url,
        r.en_stock,
        r.precio_referencial,
        r.estado
    FROM repuesto r
    INNER JOIN categoria_repuesto c ON r.id_categoria = c.id_categoria
    WHERE r.estado = 1
      AND c.estado = 1
      AND (@id IS NULL OR r.id_repuesto = @id)
    ORDER BY r.id_repuesto DESC;
END;
GO

CREATE OR ALTER PROCEDURE sp_repuestos_crear
    @id_categoria INT,
    @nombre VARCHAR(150),
    @marca_repuesto VARCHAR(100) = NULL,
    @compatibilidad VARCHAR(200) = NULL,
    @codigo_referencia VARCHAR(80) = NULL,
    @descripcion VARCHAR(500) = NULL,
    @imagen_url VARCHAR(300) = NULL,
    @en_stock BIT = 1,
    @precio_referencial DECIMAL(10, 2) = NULL
AS
BEGIN
    SET NOCOUNT ON;

    INSERT INTO repuesto (
        id_categoria,
        nombre,
        marca_repuesto,
        compatibilidad,
        codigo_referencia,
        descripcion,
        imagen_url,
        en_stock,
        precio_referencial
    )
    VALUES (
        @id_categoria,
        @nombre,
        @marca_repuesto,
        @compatibilidad,
        @codigo_referencia,
        @descripcion,
        @imagen_url,
        @en_stock,
        @precio_referencial
    );

    SELECT SCOPE_IDENTITY() AS id;
END;
GO

CREATE OR ALTER PROCEDURE sp_repuestos_actualizar
    @id_repuesto INT,
    @id_categoria INT,
    @nombre VARCHAR(150),
    @marca_repuesto VARCHAR(100) = NULL,
    @compatibilidad VARCHAR(200) = NULL,
    @codigo_referencia VARCHAR(80) = NULL,
    @descripcion VARCHAR(500) = NULL,
    @imagen_url VARCHAR(300) = NULL,
    @en_stock BIT = 1,
    @precio_referencial DECIMAL(10, 2) = NULL,
    @estado BIT = 1
AS
BEGIN
    SET NOCOUNT ON;

    UPDATE repuesto
    SET id_categoria = @id_categoria,
        nombre = @nombre,
        marca_repuesto = @marca_repuesto,
        compatibilidad = @compatibilidad,
        codigo_referencia = @codigo_referencia,
        descripcion = @descripcion,
        imagen_url = @imagen_url,
        en_stock = @en_stock,
        precio_referencial = @precio_referencial,
        estado = @estado
    WHERE id_repuesto = @id_repuesto;
END;
GO

CREATE OR ALTER PROCEDURE sp_repuestos_eliminar
    @id_repuesto INT
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE repuesto SET estado = 0 WHERE id_repuesto = @id_repuesto;
END;
GO

-- =============================================
-- 3.5 PROCEDIMIENTOS: solicitudes_cita
-- =============================================
CREATE OR ALTER PROCEDURE sp_citas_crear
    @nombre_cliente NVARCHAR(100),
    @telefono VARCHAR(20),
    @mensaje NVARCHAR(MAX),
    @placa VARCHAR(15) = NULL,
    @vehiculo_info NVARCHAR(100) = NULL
AS
BEGIN
    SET NOCOUNT ON;

    INSERT INTO solicitudes_cita (nombre_cliente, telefono, mensaje, placa, vehiculo_info)
    VALUES (@nombre_cliente, @telefono, @mensaje, @placa, @vehiculo_info);
END;
GO

CREATE OR ALTER PROCEDURE sp_solicitudes_cita_listar
AS
BEGIN
    SET NOCOUNT ON;

    SELECT
        id,
        nombre_cliente,
        telefono,
        mensaje,
        placa,
        vehiculo_info,
        estado,
        created_at
    FROM solicitudes_cita
    ORDER BY created_at DESC;
END;
GO

CREATE OR ALTER PROCEDURE sp_citas_actualizar_estado
    @id INT,
    @estado VARCHAR(20)
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE solicitudes_cita
    SET estado = @estado
    WHERE id = @id;
END;
GO

CREATE OR ALTER PROCEDURE sp_citas_actualizar
    @id INT,
    @nombre_cliente NVARCHAR(100),
    @telefono VARCHAR(20),
    @mensaje NVARCHAR(MAX),
    @placa VARCHAR(15) = NULL,
    @vehiculo_info NVARCHAR(100) = NULL,
    @estado VARCHAR(20) = 'pendiente'
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE solicitudes_cita
    SET nombre_cliente = @nombre_cliente,
        telefono = @telefono,
        mensaje = @mensaje,
        placa = @placa,
        vehiculo_info = @vehiculo_info,
        estado = @estado
    WHERE id = @id;
END;
GO

CREATE OR ALTER PROCEDURE sp_citas_eliminar
    @id INT
AS
BEGIN
    SET NOCOUNT ON;
    DELETE FROM solicitudes_cita WHERE id = @id;
END;
GO

-- =============================================
-- 3.6 PROCEDIMIENTOS: mecanicos
-- =============================================
CREATE OR ALTER PROCEDURE sp_mecanicos_crear
    @nombre VARCHAR(100),
    @especialidad VARCHAR(100),
    @experiencia_anios INT = 0,
    @foto_url VARCHAR(255) = NULL,
    @descripcion VARCHAR(MAX) = NULL
AS
BEGIN
    SET NOCOUNT ON;
    INSERT INTO mecanicos (nombre, especialidad, experiencia_anios, foto_url, descripcion)
    VALUES (@nombre, @especialidad, @experiencia_anios, @foto_url, @descripcion);

    SELECT SCOPE_IDENTITY() AS id;
END;
GO

CREATE OR ALTER PROCEDURE sp_mecanicos_obtener
    @id INT = NULL
AS
BEGIN
    SET NOCOUNT ON;
    IF @id IS NULL
        SELECT id, nombre, especialidad, experiencia_anios, foto_url, descripcion, activo
        FROM mecanicos
        WHERE activo = 1;
    ELSE
        SELECT id, nombre, especialidad, experiencia_anios, foto_url, descripcion, activo
        FROM mecanicos
        WHERE id = @id AND activo = 1;
END;
GO

CREATE OR ALTER PROCEDURE sp_mecanicos_actualizar
    @id INT,
    @nombre VARCHAR(100),
    @especialidad VARCHAR(100),
    @experiencia_anios INT,
    @foto_url VARCHAR(255) = NULL,
    @descripcion VARCHAR(MAX) = NULL,
    @activo BIT = 1
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE mecanicos
    SET nombre = @nombre,
        especialidad = @especialidad,
        experiencia_anios = @experiencia_anios,
        foto_url = @foto_url,
        descripcion = @descripcion,
        activo = @activo
    WHERE id = @id;
END;
GO

CREATE OR ALTER PROCEDURE sp_mecanicos_eliminar
    @id INT
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE mecanicos SET activo = 0 WHERE id = @id;
END;
GO

-- =============================================
-- 3.7 PROCEDIMIENTOS: trabajos_galeria
-- =============================================
CREATE OR ALTER PROCEDURE sp_galeria_obtener
    @id INT = NULL
AS
BEGIN
    SET NOCOUNT ON;
    IF @id IS NULL
        SELECT
            g.id,
            g.servicio_id,
            s.nombre AS servicio_nombre,
            c.nombre AS categoria_nombre,
            g.titulo,
            g.descripcion,
            g.imagen_antes_url,
            g.imagen_despues_url,
            g.created_at
        FROM trabajos_galeria g
        LEFT JOIN servicios s ON g.servicio_id = s.id
        LEFT JOIN categorias_servicio c ON s.categoria_id = c.id
        ORDER BY g.created_at DESC;
    ELSE
        SELECT
            g.id,
            g.servicio_id,
            s.nombre AS servicio_nombre,
            c.nombre AS categoria_nombre,
            g.titulo,
            g.descripcion,
            g.imagen_antes_url,
            g.imagen_despues_url,
            g.created_at
        FROM trabajos_galeria g
        LEFT JOIN servicios s ON g.servicio_id = s.id
        LEFT JOIN categorias_servicio c ON s.categoria_id = c.id
        WHERE g.id = @id;
END;
GO

CREATE OR ALTER PROCEDURE sp_galeria_crear
    @servicio_id INT = NULL,
    @titulo VARCHAR(100),
    @descripcion VARCHAR(MAX) = NULL,
    @imagen_antes_url VARCHAR(255) = NULL,
    @imagen_despues_url VARCHAR(255) = NULL
AS
BEGIN
    SET NOCOUNT ON;
    INSERT INTO trabajos_galeria (servicio_id, titulo, descripcion, imagen_antes_url, imagen_despues_url)
    VALUES (@servicio_id, @titulo, @descripcion, @imagen_antes_url, @imagen_despues_url);

    SELECT SCOPE_IDENTITY() AS id;
END;
GO

CREATE OR ALTER PROCEDURE sp_galeria_actualizar
    @id INT,
    @servicio_id INT = NULL,
    @titulo VARCHAR(100),
    @descripcion VARCHAR(MAX) = NULL,
    @imagen_antes_url VARCHAR(255) = NULL,
    @imagen_despues_url VARCHAR(255) = NULL
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE trabajos_galeria
    SET servicio_id = @servicio_id,
        titulo = @titulo,
        descripcion = @descripcion,
        imagen_antes_url = @imagen_antes_url,
        imagen_despues_url = @imagen_despues_url
    WHERE id = @id;
END;
GO

CREATE OR ALTER PROCEDURE sp_galeria_eliminar
    @id INT
AS
BEGIN
    SET NOCOUNT ON;
    DELETE FROM trabajos_galeria WHERE id = @id;
END;
GO

-- =============================================
-- 3.8 PROCEDIMIENTOS: testimonios
-- =============================================
CREATE OR ALTER PROCEDURE sp_testimonios_crear
    @nombre_cliente VARCHAR(100),
    @vehiculo VARCHAR(100) = NULL,
    @calificacion TINYINT,
    @comentario VARCHAR(MAX),
    @esta_publicado BIT = 0
AS
BEGIN
    SET NOCOUNT ON;
    INSERT INTO testimonios (nombre_cliente, vehiculo, calificacion, comentario, esta_publicado)
    VALUES (@nombre_cliente, @vehiculo, @calificacion, @comentario, @esta_publicado);

    SELECT SCOPE_IDENTITY() AS id;
END;
GO

CREATE OR ALTER PROCEDURE sp_testimonios_obtener
    @id INT = NULL
AS
BEGIN
    SET NOCOUNT ON;
    IF @id IS NULL
        SELECT id, nombre_cliente, vehiculo, calificacion, comentario, esta_publicado, created_at
        FROM testimonios
        WHERE esta_publicado = 1
        ORDER BY created_at DESC;
    ELSE
        SELECT id, nombre_cliente, vehiculo, calificacion, comentario, esta_publicado, created_at
        FROM testimonios
        WHERE id = @id;
END;
GO

CREATE OR ALTER PROCEDURE sp_testimonios_aprobar
    @id INT,
    @esta_publicado BIT
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE testimonios
    SET esta_publicado = @esta_publicado
    WHERE id = @id;
END;
GO

CREATE OR ALTER PROCEDURE sp_testimonios_actualizar
    @id INT,
    @nombre_cliente VARCHAR(100),
    @vehiculo VARCHAR(100) = NULL,
    @calificacion TINYINT,
    @comentario VARCHAR(MAX),
    @esta_publicado BIT = 0
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE testimonios
    SET nombre_cliente = @nombre_cliente,
        vehiculo = @vehiculo,
        calificacion = @calificacion,
        comentario = @comentario,
        esta_publicado = @esta_publicado
    WHERE id = @id;
END;
GO

CREATE OR ALTER PROCEDURE sp_testimonios_eliminar
    @id INT
AS
BEGIN
    SET NOCOUNT ON;
    DELETE FROM testimonios WHERE id = @id;
END;
GO