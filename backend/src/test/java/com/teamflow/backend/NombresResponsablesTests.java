package com.teamflow.backend;

import com.teamflow.backend.controllers.*;
import com.teamflow.backend.models.*;
import com.teamflow.backend.repositories.*;
import com.teamflow.backend.services.*;
import org.junit.jupiter.api.*;
import org.springframework.jdbc.core.*;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import java.sql.ResultSet;
import java.util.*;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;
import static org.mockito.ArgumentMatchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

class NombresResponsablesTests {
    final UsuarioRepository usuarios = mock(UsuarioRepository.class);
    final TareaRepository tareas = mock(TareaRepository.class);
    final JornadaService jornadas = mock(JornadaService.class);
    final UsernamePasswordAuthenticationToken auth = new UsernamePasswordAuthenticationToken("cuenta@fixture.test", "unused");
    final Usuario admin = usuario(1L, "Administrador", "admin");
    final Usuario owner = usuario(2L, "Gabriel Chamorro", "trabajador");
    final Tarea tarea = tarea(9L, 2L);
    static Usuario usuario(Long id, String nombre, String rol) {
        var user = new Usuario(); user.setId(id); user.setNombre(nombre); user.setRol(rol); user.setEstado("activo"); return user;
    }
    static Tarea tarea(Long id, Long owner) {
        var t = new Tarea(); t.setId(id); t.setVersion(4L); t.setAsignadoUsuarioId(owner); t.setAsignadoA("Nombre anterior"); t.setNombre("Trabajo existente"); t.setBitacora("Contenido privado"); return t;
    }
    TareaController controller() { return new TareaController(tareas, usuarios, jornadas, mock(RegistroTareaRepository.class)); }
    @BeforeEach void setup() {
        when(usuarios.findByEmail(auth.getName())).thenReturn(Optional.of(admin));
        when(usuarios.findAllById(any())).thenReturn(List.of(owner));
        when(tareas.findByActivoTrue()).thenReturn(List.of(tarea));
        when(tareas.findById(9L)).thenReturn(Optional.of(tarea));
    }
    @Test void tareasExistentesMuestranNombreActualSinReescribirLaTarea() throws Exception {
        MockMvcBuilders.standaloneSetup(controller()).build().perform(get("/api/tareas").principal(auth))
            .andExpect(status().isOk()).andExpect(jsonPath("$[0].asignadoA").value("Gabriel Chamorro"))
            .andExpect(jsonPath("$[0].asignadoUsuarioId").value(2)).andExpect(jsonPath("$[0].version").value(4));
        var stored = Tarea.class.getDeclaredField("asignadoA"); stored.setAccessible(true);
        assertEquals("Nombre anterior", stored.get(tarea));
        verify(tareas, never()).save(any());
    }
    @Test void trabajadorVeElNombreActualSinRecibirContenidoPrivadoAjeno() throws Exception {
        when(usuarios.findByEmail(auth.getName())).thenReturn(Optional.of(usuario(3L, "Gabriel Chamorro", "trabajador")));
        var mvc = MockMvcBuilders.standaloneSetup(controller()).build();
        mvc.perform(get("/api/tareas").principal(auth)).andExpect(status().isOk())
            .andExpect(jsonPath("$[0].asignadoA").value("Gabriel Chamorro"))
            .andExpect(jsonPath("$[0].bitacora").isEmpty());
        mvc.perform(get("/api/tareas/9").principal(auth)).andExpect(status().isForbidden());
    }
    @Test void elDetallePropioUsaNombreActualInclusoSiElGuardadoTeniaOtroNombre() throws Exception {
        when(usuarios.findByEmail(auth.getName())).thenReturn(Optional.of(owner));
        MockMvcBuilders.standaloneSetup(controller()).build().perform(get("/api/tareas/9").principal(auth))
            .andExpect(status().isOk()).andExpect(jsonPath("$.asignadoA").value("Gabriel Chamorro"))
            .andExpect(jsonPath("$.bitacora").value("Contenido privado"));
    }
    @Test void elMapaResuelveTodosLosResponsablesEnUnaSolaConsulta() {
        when(tareas.findByActivoTrue()).thenReturn(java.util.stream.LongStream.range(1, 101).mapToObj(id -> tarea(id, 2L)).toList());
        controller().listarTareas(auth);
        verify(usuarios, times(1)).findAllById(List.of(2L));
        verify(usuarios, never()).findById(any());
    }
    @Test void sinIdentidadEstableSeConservaElNombreHistoricoSinAdivinarLaCuenta() {
        tarea.setAsignadoUsuarioId(null);
        controller().listarTareas(auth);
        assertEquals("Nombre anterior", tarea.getAsignadoA());
        verify(usuarios, never()).findAllById(any());
    }
    @Test void unaCuentaInactivaConservaSuNombreActualEnSusTareas() {
        owner.setEstado("inactivo"); controller().listarTareas(auth);
        assertEquals("Gabriel Chamorro", tarea.getAsignadoA());
    }
    @SuppressWarnings("unchecked")
    @Test void historialUsaElNombreActualTantoAlBuscarComoAlMostrar() throws Exception {
        var jdbc = mock(JdbcTemplate.class);
        when(jdbc.queryForObject(anyString(), eq(Long.class), any(Object[].class))).thenReturn(1L);
        when(jdbc.query(anyString(), any(RowMapper.class), any(Object[].class))).thenAnswer(call -> {
            String sql = call.getArgument(0);
            assertTrue(sql.contains("LEFT JOIN usuarios u ON u.id=t.asignado_usuario_id"));
            assertTrue(sql.contains("COALESCE(u.nombre,t.asignado_a) LIKE ?"));
            var rs = mock(ResultSet.class); when(rs.getLong("id")).thenReturn(9L);
            when(rs.getString("asignado_a")).thenReturn("Gabriel Chamorro");
            RowMapper<HistorialTareaService.Resumen> mapper = call.getArgument(1);
            return List.of(mapper.mapRow(rs, 0));
        });
        var result = new HistorialTareaService(jdbc).buscar(admin, 0, 10, "Gabriel Chamorro", null, null);
        var row = ((List<HistorialTareaService.Resumen>) result.get("content")).getFirst();
        assertEquals("Gabriel Chamorro", row.responsable());
    }
    @SuppressWarnings("unchecked")
    @Test void sincronizacionPropagaRenombreSinCambiarLaVersionDeLaTarea() throws Exception {
        var jdbc = mock(JdbcTemplate.class);
        when(jdbc.query(anyString(), any(RowMapper.class))).thenAnswer(call -> {
            String sql = call.getArgument(0); assertTrue(sql.contains("COALESCE(u.nombre,t.asignado_a) AS responsable_actual"));
            var rs = mock(ResultSet.class); when(rs.getLong("id")).thenReturn(9L);
            when(rs.getObject("asignado_usuario_id", Long.class)).thenReturn(2L);
            when(rs.getObject("version", Long.class)).thenReturn(4L);
            when(rs.getString("responsable_actual")).thenReturn("Gabriel Chamorro");
            RowMapper<TaskSyncController.Clock> mapper = call.getArgument(1);
            return List.of(mapper.mapRow(rs, 0));
        });
        var response = new TaskSyncController(jdbc, usuarios, jornadas).consultar(auth);
        var rows = (List<TaskSyncController.Clock>) ((Map<?, ?>) response.getBody()).get("tasks");
        assertEquals("Gabriel Chamorro", rows.getFirst().asignadoA()); assertEquals(4L, rows.getFirst().version());
    }
}
