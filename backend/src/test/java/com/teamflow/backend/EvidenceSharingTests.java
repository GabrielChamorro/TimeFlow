package com.teamflow.backend;

import com.teamflow.backend.controllers.*;
import com.teamflow.backend.models.*;
import com.teamflow.backend.repositories.*;
import com.teamflow.backend.services.EvidenceSharingService;
import org.junit.jupiter.api.Test;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.security.core.Authentication;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import java.util.*;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class EvidenceSharingTests {
    final EvidenciaTareaRepository files=mock(EvidenciaTareaRepository.class);
    final TareaRepository tasks=mock(TareaRepository.class);
    final UsuarioRepository users=mock(UsuarioRepository.class);
    final EvidenceSharingService sharing=mock(EvidenceSharingService.class);
    final EvidenciaTareaController evidence=new EvidenciaTareaController(files,tasks,users,sharing);
    final EvidenceSharingController settings=new EvidenceSharingController(sharing,users);
    final Authentication auth=mock(Authentication.class);
    final Usuario viewer=new Usuario();
    final Tarea task=new Tarea();
    EvidenceSharingTests() {
        viewer.setId(2L);viewer.setRol("trabajador");viewer.setNombre("Otro trabajador");
        when(auth.getName()).thenReturn("viewer@test.local");
        when(users.findByEmail("viewer@test.local")).thenReturn(Optional.of(viewer));
        task.setId(10L);task.setAsignadoUsuarioId(1L);task.setEstado("En Progreso");task.setEvidencia("data:image/png;base64,anterior");
        when(tasks.findById(10L)).thenReturn(Optional.of(task));
        when(tasks.findByIdForUpdate(10L)).thenReturn(Optional.of(task));
        var file=new EvidenciaTarea();file.setTareaId(10L);file.setTipoMime("image/png");file.setContenido(new byte[]{1,2});
        when(files.findById(7L)).thenReturn(Optional.of(file));
    }
    @Test void disabledDoesNotReadPeerMetadataBlobOrLegacyImage() {
        assertEquals(403,evidence.lista(10L,auth).getStatusCode().value());
        assertEquals(403,evidence.descargar(10L,7L,auth).getStatusCode().value());
        assertEquals(403,evidence.imagenAnterior(10L,auth).getStatusCode().value());
        verifyNoInteractions(files);
    }
    @Test void enabledAllowsListingDownloadingAndLegacyButRevokesOnNextRequest() {
        when(sharing.enabled()).thenReturn(true);
        assertEquals(200,evidence.lista(10L,auth).getStatusCode().value());
        assertEquals(200,evidence.descargar(10L,7L,auth).getStatusCode().value());
        assertEquals(Map.of("evidencia",task.getEvidencia()),evidence.imagenAnterior(10L,auth).getBody());
        when(sharing.enabled()).thenReturn(false);
        clearInvocations(files);
        assertEquals(403,evidence.descargar(10L,7L,auth).getStatusCode().value());
        verifyNoInteractions(files);
    }
    @Test void sharingNeverAllowsPeerUploadDeleteOrReactivate() {
        when(sharing.enabled()).thenReturn(true);
        assertEquals(403,evidence.subir(10L,new MockMultipartFile("archivo",new byte[]{1}),auth).getStatusCode().value());
        assertEquals(403,evidence.eliminar(10L,7L,auth,null).getStatusCode().value());
        verify(files,never()).save(any());
    }
    @Test void adminAndOwnerKeepAccessWithSharingOff() {
        viewer.setRol("admin");
        assertEquals(200,evidence.descargar(10L,7L,auth).getStatusCode().value());
        viewer.setRol("trabajador");task.setAsignadoUsuarioId(2L);
        assertEquals(200,evidence.descargar(10L,7L,auth).getStatusCode().value());
    }
    @Test void sharingNeverExposesInactiveTasksOrInactiveFiles() {
        when(sharing.enabled()).thenReturn(true);task.setActivo(false);
        assertEquals(404,evidence.lista(10L,auth).getStatusCode().value());
        assertEquals(404,evidence.imagenAnterior(10L,auth).getStatusCode().value());
        task.setActivo(true);files.findById(7L).orElseThrow().setActivo(false);
        assertEquals(404,evidence.descargar(10L,7L,auth).getStatusCode().value());
    }
    @Test void onlyAdminCanChangePreferenceAndBooleanIsRequired() {
        assertEquals(403,settings.update(new EvidenceSharingController.Preference(true),auth).getStatusCode().value());
        verify(sharing,never()).setEnabled(anyBoolean());
        viewer.setRol("admin");
        assertEquals(400,settings.update(new EvidenceSharingController.Preference(null),auth).getStatusCode().value());
        assertEquals(200,settings.update(new EvidenceSharingController.Preference(true),auth).getStatusCode().value());
        verify(sharing).setEnabled(true);
    }
    @Test void anonymousCannotReadConfigurationOrEvidence() {
        assertEquals(401,settings.read(null).getStatusCode().value());
        assertEquals(401,evidence.lista(10L,null).getStatusCode().value());
        assertEquals(401,evidence.imagenAnterior(10L,null).getStatusCode().value());
        assertEquals(401,evidence.descargar(10L,7L,null).getStatusCode().value());
    }
    @Test @SuppressWarnings("unchecked") void missingPreferenceDefaultsToPrivateAndIsReadFromDatabaseEachTime() {
        JdbcTemplate jdbc=mock(JdbcTemplate.class);
        var service=new EvidenceSharingService(jdbc);
        when(jdbc.query(anyString(),any(RowMapper.class),eq("compartir_evidencias")))
            .thenReturn(List.of(),List.of(true),List.of(false));
        assertFalse(service.enabled());assertTrue(service.enabled());assertFalse(service.enabled());
        service.setEnabled(true);
        verify(jdbc).update(contains("ON DUPLICATE KEY UPDATE"),eq("compartir_evidencias"),eq(true),eq(true));
    }
}
