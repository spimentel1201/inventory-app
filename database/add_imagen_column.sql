-- ============================================================
-- Migración: agregar columna imagen a productos
-- Ejecutar SOLO si ya tenías la tabla sin la columna imagen
-- ============================================================

USE inventario_electronica;

ALTER TABLE productos
  ADD COLUMN imagen VARCHAR(255) DEFAULT NULL
  AFTER stock;
