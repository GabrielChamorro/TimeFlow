package com.teamflow.backend;
import com.teamflow.backend.controllers.*;
import com.teamflow.backend.models.*;
import com.teamflow.backend.repositories.*;
import com.teamflow.backend.services.JornadaService;
import org.junit.jupiter.api.*;
import org.springframework.data.domain.*;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import java.util.*;
import static org.mockito.Mockito.*;
import static org.mockito.ArgumentMatchers.*;
import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

class NombresAutoresTests {
    final TareaRepository tareas=mock(TareaRepository.class);
    final UsuarioRepository usuarios=mock(UsuarioRepository.class);
    final RegistroTareaRepository registros=mock(RegistroTareaRepository.class);
    final RegistroTareaController controller=new RegistroTareaController(tareas,usuarios,registros);
    final UsernamePasswordAuthenticationToken auth=new UsernamePasswordAuthenticationToken("own@fixture.test","unused");
    final Usuario user=new Usuario(); final Usuario autor=new Usuario(); final Tarea tarea=new Tarea();
    RegistroTarea nota(Long id,Long autorId,String tipo) {
        var r=new RegistroTarea();r.id=id;r.tareaId=7L;r.autorId=autorId;r.autorNombre="Nombre anterior";
        r.tipo=tipo;r.contenido="Contenido original";r.creadoEnMs=1796059742000L;return r;
    }
    void pagina(RegistroTarea... rows) {
        when(registros.findByTareaIdAndTipoInOrderByCreadoEnMsAscIdAsc(eq(7L),anyList(),any(Pageable.class)))
            .thenReturn(new PageImpl<>(List.of(rows)));
    }
    @BeforeEach void setup() {
        user.setId(1L);user.setRol("trabajador");user.setNombre("Responsable de la tarea");
        autor.setId(2L);autor.setNombre("Gabriel Chamorro");autor.setEstado("activo");
        tarea.setId(7L);tarea.setAsignadoUsuarioId(1L);tarea.setEstado("Finalizada");
        when(usuarios.findByEmail(auth.getName())).thenReturn(Optional.of(user));
        when(tareas.findById(7L)).thenReturn(Optional.of(tarea));
        when(usuarios.findAllById(any())).thenReturn(List.of(autor));
    }
    @Test void notaExistenteMuestraAutorActualSinModificarTextoFechaNiRegistro() throws Exception {
        var row=nota(9L,2L,"NOTA");pagina(row);
        MockMvcBuilders.standaloneSetup(controller).build().perform(get("/api/tareas/7/registros").principal(auth))
            .andExpect(status().isOk()).andExpect(jsonPath("$.content[0].autorNombre").value("Gabriel Chamorro"))
            .andExpect(jsonPath("$.content[0].autorId").value(2)).andExpect(jsonPath("$.content[0].contenido").value("Contenido original"))
            .andExpect(jsonPath("$.content[0].creadoEnMs").value(1796059742000L));
        assertEquals("Nombre anterior",row.autorNombre);verify(registros,never()).save(any());
    }
    @Test void rechazosUsanLaMismaIdentidadDeAutorInclusoConCuentaInactiva() throws Exception {
        autor.setEstado("inactivo");pagina(nota(9L,2L,"RECHAZO"));
        MockMvcBuilders.standaloneSetup(controller).build().perform(get("/api/tareas/7/registros?tipo=RECHAZO").principal(auth))
            .andExpect(status().isOk()).andExpect(jsonPath("$.content[0].autorNombre").value("Gabriel Chamorro"));
    }
    @Test void noAsignaElResponsableActualComoAutorDeNotasSinIdentidad() throws Exception {
        var row=nota(9L,null,"LEGADO");row.autorNombre=null;row.creadoEnMs=null;pagina(row);
        MockMvcBuilders.standaloneSetup(controller).build().perform(get("/api/tareas/7/registros").principal(auth))
            .andExpect(status().isOk()).andExpect(jsonPath("$.content[0].autorNombre").isEmpty())
            .andExpect(jsonPath("$.content[0].creadoEnMs").isEmpty());
        verify(usuarios,never()).findAllById(any());
    }
    @Test void autoresHomonimosSeResuelvenPorIDYEnUnaSolaConsulta() throws Exception {
        var otro=new Usuario();otro.setId(3L);otro.setNombre("Otro autor");
        when(usuarios.findAllById(any())).thenReturn(List.of(autor,otro));pagina(nota(9L,2L,"NOTA"),nota(10L,3L,"NOTA"),nota(11L,2L,"NOTA"));
        MockMvcBuilders.standaloneSetup(controller).build().perform(get("/api/tareas/7/registros").principal(auth))
            .andExpect(status().isOk()).andExpect(jsonPath("$.content[0].autorNombre").value("Gabriel Chamorro"))
            .andExpect(jsonPath("$.content[1].autorNombre").value("Otro autor"));
        verify(usuarios,times(1)).findAllById(List.of(2L,3L));
    }
    @Test void usuarioAjenoSigueSinAccesoAunqueCompartaNombreConUnAutor() {
        tarea.setAsignadoUsuarioId(8L);user.setNombre("Gabriel Chamorro");
        assertEquals(403,controller.listar(7L,"NOTA",0,20,auth).getStatusCode().value());
        verifyNoInteractions(registros);
    }
    @Test void sincronizacionNotificaCambiosDeCualquierCuentaSinReescribirTareas() {
        var jdbc=mock(JdbcTemplate.class);when(jdbc.queryForObject("SELECT COALESCE(SUM(version),0) FROM usuarios",Long.class)).thenReturn(12L);
        var result=new TaskSyncController(jdbc,usuarios,mock(JornadaService.class)).consultar(auth);
        assertEquals("12",((Map<?,?>)result.getBody()).get("directoryVersion"));
        verify(jdbc,never()).update(anyString());
    }
}
