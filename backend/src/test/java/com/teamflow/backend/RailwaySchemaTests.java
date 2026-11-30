package com.teamflow.backend;

import com.teamflow.backend.models.*;
import jakarta.persistence.*;
import org.junit.jupiter.api.Test;
import java.lang.reflect.Modifier;
import java.nio.charset.StandardCharsets;
import java.util.regex.Pattern;
import static org.junit.jupiter.api.Assertions.*;

class RailwaySchemaTests {
    @Test void freshSchemaContainsEveryPersistedEntityColumn() throws Exception {
        String sql;
        try (var stream = getClass().getResourceAsStream("/db/railway-schema.sql")) {
            assertNotNull(stream);
            sql = new String(stream.readAllBytes(), StandardCharsets.UTF_8);
        }
        for (var entity : new Class<?>[]{Usuario.class,Tarea.class,Jornada.class,TipoTarea.class,Mensaje.class,EvidenciaTarea.class,RegistroTarea.class}) {
            String table = entity.getAnnotation(Table.class).name();
            var match = Pattern.compile("CREATE TABLE IF NOT EXISTS " + table + " \\((.*?)\\) ENGINE", Pattern.DOTALL).matcher(sql);
            assertTrue(match.find(), table);
            String definition = match.group(1);
            for (var field : entity.getDeclaredFields()) {
                if (Modifier.isStatic(field.getModifiers()) || field.isAnnotationPresent(Transient.class) || field.isAnnotationPresent(ElementCollection.class)) continue;
                var annotation = field.getAnnotation(Column.class);
                var join = field.getAnnotation(JoinColumn.class);
                String column = join != null ? join.name() : annotation != null && !annotation.name().isEmpty() ? annotation.name() : field.getName().replaceAll("([a-z])([A-Z])", "$1_$2").toLowerCase();
                assertTrue(Pattern.compile("(?:^|,)\\s*" + column + "\\s+").matcher(definition).find(), table + "." + column);
            }
        }
        assertFalse(Pattern.compile("(?im)^\\s*(DROP|TRUNCATE|DELETE|INSERT|UPDATE|ALTER|USE)\\b").matcher(sql).find());
    }
}
