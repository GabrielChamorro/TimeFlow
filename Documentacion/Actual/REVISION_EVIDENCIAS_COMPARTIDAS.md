# Visibilidad de evidencias del equipo

Actualización del 30 de noviembre de 2026.

## Comportamiento

El administrador puede activar o desactivar la consulta de evidencias ajenas desde Monitoreo Espacial y Nodos. La opción comienza desactivada y queda guardada en MySQL. Los administradores y los responsables mantienen su acceso. Activar la opción permite a los trabajadores listar, abrir y descargar evidencias de otras tareas activas, con independencia del estado de progreso o revisión.

Las operaciones de subida, desactivación y reactivación conservan sus permisos anteriores. Las notas y descripciones privadas de otras cuentas siguen excluidas de la vista compartida del mapa. Las imágenes heredadas se consultan mediante un endpoint separado con la misma comprobación de acceso que los adjuntos.

## Validación automática

178 pruebas del backend aprobadas, incluyendo ocho casos nuevos para la preferencia y el acceso a evidencias. Se comprobaron los estados activado y desactivado, la revocación en la siguiente solicitud, el acceso del administrador y del responsable, el rechazo de usuarios sin sesión, las tareas y archivos desactivados y la restricción de cambios a administradores.

112 pruebas del frontend aprobadas y compilación de producción correcta.

El manual Word se actualizó a 24 páginas, con instrucciones del nuevo control, su estado inicial y sus límites. También se corrigieron sus puertos locales a 15431 y 18431. Se revisó la presentación del documento renderizado.
