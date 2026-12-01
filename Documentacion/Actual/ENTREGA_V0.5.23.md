# Entrega actual de TimeFlow

Revisión documental del 30 de noviembre de 2026. Código 0.5.23 SNAPSHOT, con puertos personalizados, despliegue Railway y control de evidencias compartidas.

## Estado de los sprints

El Sprint 6 registra cierre técnico local el 16 de noviembre. Su aceptación formal sigue pendiente. Los resultados y las reservas originales se conservan en su informe, con una actualización posterior fechada para evitar atribuir los cambios del Sprint 7 al cierre anterior.

El Sprint 7 está en curso. Hay manual, guías, fuentes publicadas y aplicación disponible en Railway. Quedan por completar los ensayos, la aceptación, la evaluación con participantes y la validación operativa y recuperación en el entorno online.

## Acceso y datos

La dirección disponible es https://timeflow-production-929b8da6.up.railway.app/. El dominio principal https://timeflowchile.cl/ está activo y verificado en Railway. Sus comprobaciones de HTTPS y carga del programa fueron aprobadas el 30 de noviembre a las 17:07 de Chile.

En Windows se utilizan los puertos 15431 para la página y 18431 para el servidor. MySQL conserva 3306. En Railway se compilan y publican ambos componentes con el Dockerfile de la raíz. Los datos locales y online no se transfieren automáticamente.

La preferencia de compartir evidencias comienza desactivada, la controla el administrador y se conserva en la tabla configuracion_equipo. Activarla permite consultar y descargar archivos de otras tareas activas. No permite modificar sus notas ni sus archivos. No elimina las copias descargadas al desactivarla.

## Documentación vigente

El manual tiene 25 páginas e incluye instalación, pantallas, permisos y acceso por internet. Complementaria contiene nueve documentos Word y dos planillas Excel con revisión documental 4. El Product Backlog tiene edición 1.5 y conserva las 23 historias, los 28 requisitos y los 94 puntos originales. RNF 2 queda comprobado online. La aceptación formal del equipo permanece pendiente.

Las fuentes del repositorio no incluyen JAR, dist, node_modules, bases, respaldos ni claves. Para una demostración offline se debe preparar un paquete reproducible y datos controlados. El instalador integrado sigue siendo el punto de entrada para Windows.

## Evidencia de pruebas

Los registros del 30 de noviembre conservan 178 pruebas del backend y 112 del frontend aprobadas, junto con la compilación del frontend. Están en Evidencias/Sprint7/2026-11-30. Los grupos históricos no se suman como casos independientes. La actualización documental no volvió a ejecutar las pruebas del programa.

El código publicado de referencia llega a 0de0f36. Los permisos compartidos se incorporaron en c3ad0ec y el despliegue Railway en f1cc4be. Las copias documentales se revisan por separado de la aceptación académica del equipo.

## Pruebas de publicación online listas

El 30 de noviembre de 2026 a las 17:07 de Chile se aprobaron cinco comprobaciones: página principal con HTTPS válido en el dominio propio, carga de su archivo principal, página principal con HTTPS válido en Railway, carga de su archivo principal y coincidencia del programa entregado por ambos accesos. Las cuatro solicitudes respondieron HTTP 200 y los archivos del programa tuvieron el mismo SHA256.

El registro está en Evidencias/Sprint7/2026-11-30/Pruebas_online_verificadas.json. RNF 2 queda comprobado online. Las capturas aportadas anteriormente conservan el uso con administrador y trabajador. Esta comprobación no modifica datos ni añade una prueba nueva con sesión. La recuperación de respaldos, el rendimiento, los casos operativos restantes y la aceptación formal mantienen sus propios pendientes.


## Revisión del 1 de diciembre de 2026

La página publicada usa el nombre TimeFlow y su icono TF. El Product Backlog edición 1.5 actualiza criterios de archivos, historial, desactivación y perfiles del mapa. El manual indica 25 archivos y 300 MB por tarea. Las planillas conservan las fórmulas y la aceptación pendiente.

El documento 08 Revisión de alineación y modelos TimeFlow, en Documentacion/Complementaria, responde a los 43 puntos de la revisión recibida e incluye modelos actuales y mejoras incorporadas retrospectivamente. La presentación corregida está en Documentacion/Sprint7/Presentacion_final_TimeFlow.pptx. Los acuerdos de roles, las reuniones, la evaluación de uso y la aceptación formal mantienen sus pendientes reales.
