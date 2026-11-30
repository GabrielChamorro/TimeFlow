package com.teamflow.backend.controllers;

import com.teamflow.backend.repositories.UsuarioRepository;
import com.teamflow.backend.security.TaskAccessRules;
import com.teamflow.backend.services.EvidenceSharingService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/configuracion/evidencias")
public class EvidenceSharingController {
    private final EvidenceSharingService sharing;
    private final UsuarioRepository usuarios;
    public EvidenceSharingController(EvidenceSharingService sharing, UsuarioRepository usuarios) {
        this.sharing = sharing; this.usuarios = usuarios;
    }
    public record Preference(Boolean compartirEvidencias) {}

    @GetMapping public ResponseEntity<?> read(Authentication auth) {
        if (auth == null || usuarios.findByEmail(auth.getName()).isEmpty()) return ResponseEntity.status(401).build();
        return response();
    }
    @PutMapping public ResponseEntity<?> update(@RequestBody Preference preference, Authentication auth) {
        var usuario = auth == null ? null : usuarios.findByEmail(auth.getName()).orElse(null);
        if (usuario == null) return ResponseEntity.status(401).build();
        if (!TaskAccessRules.admin(usuario)) return ResponseEntity.status(403).build();
        if (preference == null || preference.compartirEvidencias() == null)
            return ResponseEntity.badRequest().body(Map.of("message", "Indica si deseas compartir las evidencias."));
        sharing.setEnabled(preference.compartirEvidencias());
        return response();
    }
    private ResponseEntity<?> response() {
        return ResponseEntity.ok().header("Cache-Control", "no-store")
                .body(new Preference(sharing.enabled()));
    }
}
