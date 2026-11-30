# Puertos locales — TimeFlow V0.5.23

Se cambiaron los puertos predeterminados de desarrollo para reducir posibles conflictos locales.

| Servicio | Anterior | Nuevo |
| --- | --- | --- |
| Backend Spring Boot | 8080 | 18431 |
| Frontend React con Vite | 5173 | 15431 |
| MySQL | 3306 | 3306 (sin cambios) |

## Inicio en Windows

1. Ejecutar `INSTALAR_DEPENDENCIAS_TIMEFLOW.bat`. Comprueba las dependencias ya instaladas.
2. Ejecutar `backend/iniciar_servidor.bat`.
3. Ejecutar `frontend/iniciar_servidor.bat`, que abre `http://localhost:15431/`.

El instalador genera un `config_local.bat` nuevo con el origen del frontend actualizado. Si ya existe una configuración anterior con únicamente `CORS_ALLOWED_ORIGINS=http://localhost:5173`, el iniciador del backend adapta ese valor **solo para esa sesión**, sin reemplazar contraseñas ni editar el archivo privado. Si hay otros orígenes personalizados, se deben revisar expresamente.

No se requieren migraciones MySQL por este cambio.

**Al publicar en Internet:** el puerto de Vite es solo para desarrollo. Un sitio normal se abre por HTTPS (443), mientras que el backend necesita una ejecución Java 21 autorizada y un proxy o ruta de API configurada en el alojamiento. No subir archivos `.bat`, claves privadas, SQL con datos ni el backend a `public_html`. La variable `VITE_API_URL` deberá apuntar al destino HTTPS real de la API y el frontend deberá compilarse para ese entorno.

Nota: los documentos históricos de versiones anteriores pueden mencionar 8080/5173; se conservan como registro histórico y no representan la configuración de esta entrega.
