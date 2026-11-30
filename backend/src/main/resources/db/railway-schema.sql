-- TimeFlow V0.5.23. Inicializacion de una base NUEVA seleccionada por DB_URL.
-- No cambia de base, no importa datos y no actualiza instalaciones anteriores.
-- Las tablas ya existentes se conservan. Las migraciones antiguas se revisan aparte.

CREATE TABLE IF NOT EXISTS usuarios (
 id BIGINT AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(100) NOT NULL,
 email VARCHAR(150) NOT NULL UNIQUE, password_hash VARCHAR(255) NULL,
 rol VARCHAR(50) DEFAULT 'trabajador', estado VARCHAR(50) DEFAULT 'activo',
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 version BIGINT NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS tareas (
 id BIGINT AUTO_INCREMENT PRIMARY KEY, codigo VARCHAR(50) UNIQUE NOT NULL,
 nombre VARCHAR(180) NOT NULL, descripcion TEXT, tipo VARCHAR(100) DEFAULT 'Custom',
 asignado_a VARCHAR(120) NOT NULL, asignado_usuario_id BIGINT NULL, fecha VARCHAR(20), fecha_inicio VARCHAR(50),
 fecha_fin VARCHAR(50), fecha_limite VARCHAR(50), meta VARCHAR(500),
 meta_cumplida BOOLEAN DEFAULT FALSE, estado VARCHAR(50) DEFAULT 'En Progreso',
 posicion_x DOUBLE, posicion_y DOUBLE, dependencia_id BIGINT NULL, bitacora TEXT, evidencia LONGTEXT, activo TINYINT(1) NOT NULL DEFAULT 1,
 version BIGINT NOT NULL DEFAULT 0,
 finalizada_en_ms BIGINT NULL,
 tiempo_acumulado_ms BIGINT NULL,
 tiempo_inicio_ms BIGINT NULL,
 INDEX idx_tareas_historial (estado,activo,finalizada_en_ms,id),
 INDEX idx_tareas_historial_responsable (asignado_usuario_id,estado,activo,finalizada_en_ms,id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS jornadas (
 id BIGINT AUTO_INCREMENT PRIMARY KEY,
 usuario_id BIGINT NOT NULL, entrada DATETIME(6) NOT NULL,
 salida DATETIME(6) NULL, usuario_activo_id BIGINT NULL UNIQUE,
 INDEX idx_jornadas_usuario_entrada (usuario_id,entrada),
 CONSTRAINT fk_jornadas_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS tipos_tarea (
 id BIGINT AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(100) UNIQUE NOT NULL, descripcion TEXT, activo TINYINT(1) NOT NULL DEFAULT 1,
 version BIGINT NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS mensajes (
 id BIGINT AUTO_INCREMENT PRIMARY KEY, chat_id VARCHAR(50), recipient_id BIGINT,
 sender_id BIGINT NOT NULL, sender_name VARCHAR(100) NOT NULL,
 sender_avatar VARCHAR(50), sender_role VARCHAR(50) NOT NULL,
 text TEXT NOT NULL, timestamp VARCHAR(50) NOT NULL, activo TINYINT(1) NOT NULL DEFAULT 1,
 INDEX idx_mensajes_chat_id (chat_id),
 INDEX idx_mensajes_sender_id (sender_id),
 INDEX idx_mensajes_recipient_id (recipient_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS evidencias_tarea (
 id BIGINT AUTO_INCREMENT PRIMARY KEY, tarea_id BIGINT NOT NULL,
 nombre_original VARCHAR(200) NOT NULL, tipo_mime VARCHAR(100) NOT NULL,
 tamano_bytes BIGINT NOT NULL, fecha_subida DATETIME(6) NOT NULL,
 contenido LONGBLOB NOT NULL, activo TINYINT(1) NOT NULL DEFAULT 1,
 INDEX idx_evidencias_tarea (tarea_id),
 CONSTRAINT fk_evidencias_tarea FOREIGN KEY (tarea_id) REFERENCES tareas(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS tarea_dependencias (
    tarea_id BIGINT NOT NULL,
    dependencia_id BIGINT NOT NULL,
    PRIMARY KEY (tarea_id, dependencia_id),
    INDEX idx_tarea_dependencias_previa (dependencia_id),
    CONSTRAINT fk_tarea_dependencias_tarea FOREIGN KEY (tarea_id)
        REFERENCES tareas(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS sesiones_jwt (
 session_hash CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL PRIMARY KEY,
 usuario_id BIGINT NOT NULL,
 expires_at_ms BIGINT NOT NULL,
 INDEX idx_sesiones_usuario (usuario_id),
 INDEX idx_sesiones_expiracion (expires_at_ms),
 CONSTRAINT fk_sesiones_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS renovaciones_jwt (
 token_hash CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL PRIMARY KEY,
 session_hash CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
 used_at_ms BIGINT NULL,
 INDEX idx_renovaciones_sesion (session_hash),
 CONSTRAINT fk_renovacion_sesion FOREIGN KEY (session_hash) REFERENCES sesiones_jwt(session_hash) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS tarea_registros (
 id BIGINT AUTO_INCREMENT PRIMARY KEY,
 tarea_id BIGINT NOT NULL,
 autor_id BIGINT NULL,
 autor_nombre VARCHAR(100) NULL,
 tipo VARCHAR(20) NOT NULL,
 contenido TEXT NOT NULL,
 creado_en_ms BIGINT NULL,
 INDEX idx_registros_tarea_tipo_fecha (tarea_id,tipo,creado_en_ms,id),
 CONSTRAINT fk_registros_tarea FOREIGN KEY (tarea_id) REFERENCES tareas(id),
 CONSTRAINT fk_registros_autor FOREIGN KEY (autor_id) REFERENCES usuarios(id),
 INDEX idx_registros_tarea_id (tarea_id,id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
