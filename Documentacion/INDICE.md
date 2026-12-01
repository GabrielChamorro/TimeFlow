# Índice de archivos — TimeFlow V0.5.23

La carpeta principal contiene únicamente los elementos necesarios para
instalar e iniciar TimeFlow, además del README y `.gitignore`.

- `INSTALAR_DEPENDENCIAS_TIMEFLOW.bat`: instalador único; comprueba las dependencias ya disponibles.
- `backend/iniciar_servidor.bat`: inicia el backend.
- `frontend/iniciar_servidor.bat`: inicia el frontend.
- `Documentacion/Actual/`: documentos de la entrega actual e instalación.
- `Documentacion/Historial/Cambios/`: registros de cambios de versiones anteriores.
- `Documentacion/Historial/Entregas/`: informes de entregas anteriores.
- `Documentacion/Historial/Pruebas/`: pruebas y resultados históricos.
- `Documentacion/Historial/Guias/`: instrucciones antiguas e inventarios.
- `Documentacion/Prototipos/`: maquetas HTML históricas que no forman parte de la aplicación.
- `scripts/historicos/`: scripts de mantenimiento de versiones antiguas.
- `Documentacion/Sprint5/`, `Documentacion/Sprint6/`, `Evidencias/`: documentación y evidencias originales.

La reorganización inicial se conserva como antecedente. La entrega actual agrega puertos personalizados, despliegue Railway y control de evidencias compartidas. La documentación vigente se identifica a continuación.

No utilices los scripts de migración históricos para instalar V0.5.23:
el instalador principal ya gestiona la base de datos.

## Carpetas de backend y frontend

Para facilitar la lectura, en `backend/` se agruparon los verificadores y
auxiliares de instalacion en `backend/interno/`, y las herramientas de
desarrollo, auditoria y documentacion auxiliar en `backend/herramientas/`.
En `frontend/`, la deteccion de Node se encuentra en `frontend/interno/`.

No necesitas abrir esos auxiliares para instalar o usar TimeFlow. Conserva
los archivos en sus carpetas: los iniciadores y el instalador los encuentran
por sus rutas actualizadas.

## Documentación vigente al 30 de noviembre de 2026

* Actual/ENTREGA_V0.5.23.md resume la entrega y sus pendientes.
* Actual/Product_Backlog_TimeFlow_V0.5.23.docx conserva las historias originales y actualiza la comprobación online.
* Complementaria reúne ocho guías Word y dos planillas Excel actualizadas.
* Sprint6 contiene el backlog y el cierre local con actualización posterior fechada.
* Sprint7 contiene el backlog actualizado, el informe de avance y el manual de usuario de 25 páginas.
* Evidencias/Sprint7/2026-11-30 conserva las ejecuciones de pruebas citadas.

Los informes antiguos de Sprint6 mantienen sus resultados históricos. Para el estado vigente se usan los Word actualizados y el resumen de entrega actual. No se consideran nuevas las pruebas históricas.


## Revisión del 1 de diciembre de 2026

La página publicada usa el nombre TimeFlow y su icono TF. El Product Backlog edición 1.5 actualiza criterios de archivos, historial, desactivación y perfiles del mapa. El manual indica 25 archivos y 300 MB por tarea. Las planillas conservan las fórmulas y la aceptación pendiente.

El documento 08 Revisión de alineación y modelos TimeFlow, en Documentacion/Complementaria, responde a los 43 puntos de la revisión recibida e incluye modelos actuales y mejoras incorporadas retrospectivamente. La presentación corregida está en Documentacion/Sprint7/Presentacion_final_TimeFlow.pptx. Los acuerdos de roles, las reuniones, la evaluación de uso y la aceptación formal mantienen sus pendientes reales.
