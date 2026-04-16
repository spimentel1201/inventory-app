-- ============================================================
-- Script SQL: Tablas para el Sistema de Inventario
-- Base de datos: Aiven Cloud MySQL (defaultdb)
-- ============================================================
-- NOTA: No se crean ni se cambia la BD porque Aiven
-- ya provee "defaultdb". Conecta directamente y ejecuta esto.
-- ============================================================

-- 2. Tabla de usuarios (autenticación)
CREATE TABLE IF NOT EXISTS usuarios (
  id           INT           AUTO_INCREMENT PRIMARY KEY,
  username     VARCHAR(50)   NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at   TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 3. Tabla de productos (inventario)
CREATE TABLE IF NOT EXISTS productos (
  id          INT            AUTO_INCREMENT PRIMARY KEY,
  nombre      VARCHAR(150)   NOT NULL,
  descripcion TEXT,
  precio      DECIMAL(10,2)  NOT NULL DEFAULT 0.00,
  stock       INT            NOT NULL DEFAULT 0,
  imagen      VARCHAR(255)   DEFAULT NULL,  -- Nombre del archivo de imagen subido
  created_at  TIMESTAMP      DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP      DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 4. Datos de ejemplo (opcional — elimina si no los necesitas)
INSERT INTO productos (nombre, descripcion, precio, stock) VALUES
  ('Laptop ASUS ROG Strix G16',       'Laptop gamer con RTX 4060, 16GB RAM, 512GB SSD',                   1299.99, 15),
  ('Monitor LG UltraGear 27"',        'Monitor IPS 165Hz, 1ms, QHD 2560x1440',                             349.99, 30),
  ('Teclado mecánico Corsair K70',     'Switches Cherry MX Red, retroiluminación RGB por tecla',            129.99, 50),
  ('Mouse Logitech G502 X Plus',      'Mouse inalámbrico con sensor HERO 25K, 13 botones programables',     89.99, 45),
  ('Audífonos Sony WH-1000XM5',       'Cancelación de ruido activa, Bluetooth 5.2, 30h batería',           299.99, 25),
  ('SSD Samsung 990 PRO 2TB',         'NVMe M.2, lectura 7450MB/s, escritura 6900MB/s',                    179.99, 60),
  ('Tarjeta gráfica NVIDIA RTX 4070', 'GPU 12GB GDDR6X, DLSS 3, ray tracing',                             549.99, 10),
  ('Fuente de poder EVGA 750W',       '80+ Gold, modular, ventilador 135mm',                                99.99, 35);
