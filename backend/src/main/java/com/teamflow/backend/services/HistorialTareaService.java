package com.teamflow.backend.services;
import com.teamflow.backend.models.Usuario;
import com.teamflow.backend.security.TaskAccessRules;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import java.util.*;

@Service
public class HistorialTareaService {
    private final JdbcTemplate jdbc;
    public HistorialTareaService(JdbcTemplate jdbc) { this.jdbc=jdbc; }
    public record Resumen(Long id,String codigo,String nombre,String responsable,String estado,String fechaCreacion,Long finalizadaEnMs) {}
    public Map<String,Object> buscar(Usuario usuario,int page,int size,String query,Long desde,Long hasta) {
        String from=" FROM tareas t LEFT JOIN usuarios u ON u.id=t.asignado_usuario_id";
        String responsable="COALESCE(u.nombre,t.asignado_a)";
        var where=new StringBuilder(" WHERE t.estado='Finalizada' AND t.activo=1");
        var args=new ArrayList<Object>();
        if (!TaskAccessRules.admin(usuario)) {
            where.append(" AND (t.asignado_usuario_id=? OR (t.asignado_usuario_id IS NULL AND LOWER(t.asignado_a)=LOWER(?) AND 1=(SELECT COUNT(*) FROM usuarios WHERE LOWER(nombre)=LOWER(?))))");
            args.add(usuario.getId());args.add(usuario.getNombre());args.add(usuario.getNombre());
        }
        if (desde!=null) {where.append(" AND t.finalizada_en_ms>=?");args.add(desde);}
        if (hasta!=null) {where.append(" AND t.finalizada_en_ms<?");args.add(hasta);}
        if (!query.isBlank()) {
            where.append(" AND (t.nombre LIKE ? ESCAPE '!' OR t.codigo LIKE ? ESCAPE '!' OR "+responsable+" LIKE ? ESCAPE '!')");
            String escaped="%"+query.replace("!","!!").replace("%","!%").replace("_","!_")+"%";
            args.add(escaped);args.add(escaped);args.add(escaped);
        }
        Long count=jdbc.queryForObject("SELECT COUNT(*)"+from+where,Long.class,args.toArray());
        args.add(size);args.add((long)page*size);
        // Proyección SQL: nunca se seleccionan bitácoras, evidencias ni colecciones para la lista.
        var rows=jdbc.query("SELECT t.id,t.codigo,t.nombre,"+responsable+" AS asignado_a,t.estado,t.fecha,t.finalizada_en_ms"+from+where+" ORDER BY t.finalizada_en_ms DESC,t.id DESC LIMIT ? OFFSET ?",
            (rs,n)->new Resumen(rs.getLong("id"),rs.getString("codigo"),rs.getString("nombre"),rs.getString("asignado_a"),rs.getString("estado"),rs.getString("fecha"),(Long)rs.getObject("finalizada_en_ms")),args.toArray());
        long total=count==null?0:count;
        return Map.of("content",rows,"page",page,"size",size,"totalElements",total,"totalPages",(total+size-1)/size);
    }
}
