package com.teamflow.backend.services;

import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

/** Preferencia del equipo persistente. Nunca amplía permisos de escritura. */
@Service
@Order(-1)
public class EvidenceSharingService implements CommandLineRunner {
    private final JdbcTemplate jdbc;
    public EvidenceSharingService(JdbcTemplate jdbc) { this.jdbc = jdbc; }

    @Override public void run(String... args) {
        jdbc.execute("""
            CREATE TABLE IF NOT EXISTS configuracion_equipo (
                clave VARCHAR(80) NOT NULL PRIMARY KEY,
                habilitada BOOLEAN NOT NULL DEFAULT FALSE
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
            """);
    }

    public boolean enabled() {
        var rows = jdbc.query("SELECT habilitada FROM configuracion_equipo WHERE clave = ?",
                (rs, row) -> rs.getBoolean(1), "compartir_evidencias");
        return !rows.isEmpty() && Boolean.TRUE.equals(rows.getFirst());
    }

    public void setEnabled(boolean enabled) {
        jdbc.update("""
            INSERT INTO configuracion_equipo (clave, habilitada) VALUES (?, ?)
            ON DUPLICATE KEY UPDATE habilitada = ?
            """, "compartir_evidencias", enabled, enabled);
    }
}
