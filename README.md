# TimeFlow

Plataforma web para registrar jornadas, organizar tareas y revisar el trabajo del equipo.

## Versión del repositorio

El código corresponde a **V1.0.0**, con base en `TimeFlow_V0.5.23_Puertos_Personalizados.zip` y las mejoras posteriores de Railway y permisos de evidencias. Backend y frontend deben utilizarse juntos. Los sprints 6 y 7 están cerrados por confirmación del responsable el 4 de diciembre de 2026. La versión 1.0 conserva el funcionamiento de la última versión probada.

Se incluyen las fuentes, los instaladores, los archivos SQL, las pruebas y la documentación. Las compilaciones, las dependencias descargadas y las configuraciones privadas se generan en cada equipo y no se incluyen en Git.

## Instalación en Windows

1. Descarga el repositorio completo y extrae sus archivos. Conserva las carpetas `backend`, `frontend` y `scripts` junto al instalador principal.
2. Ejecuta `INSTALAR_DEPENDENCIAS_TIMEFLOW.bat` desde la carpeta principal. Acepta los permisos de administrador y sigue el resultado en la ventana elevada.
3. El instalador comprueba Java 21, Node.js y npm, Visual C++, MySQL, la configuración local y los paquetes del proyecto. Necesita internet para descargar lo que falte.
4. Introduce la contraseña actual de MySQL cuando se solicite. Si MySQL es nuevo, conserva la contraseña definida durante su instalación.
5. Si no existen usuarios, configura el correo y la contraseña del administrador inicial de TimeFlow. Esta cuenta es distinta de la cuenta de MySQL.
6. Espera el resumen final y comprueba que aparezca `TODO LISTO`. Si hay un error, revisa `backend/INSTALADOR_DIAGNOSTICO.txt` antes de iniciar los servidores.

La configuración privada se guarda en `backend/config_local.bat`, excluido de Git. No hay una contraseña universal para iniciar sesión.

Si ya hay una base de datos, detén el backend anterior antes de instalar. El instalador revisa las bases compatibles desde V0.5.19 y crea un respaldo externo antes de aplicar cambios pendientes. Las bases anteriores requieren revisar su procedimiento de actualización. Conserva el respaldo y los mensajes del instalador.

## Iniciar la aplicación

1. Comprueba que el servicio MySQL esté disponible.
2. Ejecuta `backend/iniciar_servidor.bat` y espera a que el backend termine de iniciar en el puerto 18431.
3. Ejecuta `frontend/iniciar_servidor.bat` y deja ambas ventanas abiertas.
4. Abre [TimeFlow local](http://localhost:15431/) e ingresa con la cuenta configurada o con una cuenta existente.

La configuración incluida funciona en el propio computador. Utiliza `localhost` tanto para la página como para la API. Acceder desde otro equipo requiere preparar el despliegue y su configuración.

Para detener la aplicación, guarda el trabajo y cierra la sesión. Presiona Ctrl y C en la ventana del frontend y después en la del backend. Al volver a utilizarla, inicia los dos servidores en el mismo orden. No es necesario repetir la instalación si las dependencias están completas.

## Puertos de esta entrega

Frontend: `http://localhost:15431/`. Backend: `http://localhost:18431`. MySQL conserva el puerto 3306. No se requieren migraciones de base de datos por este cambio.

El iniciador del backend adapta el origen anterior `http://localhost:5173` solo en su sesión si encuentra ese valor exacto en una configuración privada existente. Otros orígenes personalizados deben revisarse expresamente. No reemplaza las contraseñas guardadas.

El manual actualizado utiliza los puertos actuales. Los documentos anteriores pueden mencionar 5173 y 8080. Para la configuración actual, utiliza las direcciones de este README y la [guía de puertos locales](Documentacion/Actual/PUERTOS_LOCALES_V0.5.23.md).

## Visibilidad de evidencias del equipo

En Monitoreo Espacial y Nodos, el administrador dispone de **Compartir evidencias entre trabajadores**, sobre el panel de presencia. Está desactivado inicialmente. Al activarlo, los trabajadores pueden consultar y descargar los archivos de tareas ajenas, incluidas las imágenes heredadas. La opción no concede permisos para modificar esas tareas, sus notas ni sus archivos.

El valor se guarda en MySQL y se conserva al reiniciar. La tabla `configuracion_equipo` se prepara automáticamente al iniciar el backend. El servidor comprueba la preferencia en cada consulta y descarga. Las páginas abiertas actualizan el estado cada cinco segundos. La desactivación no elimina copias que alguien ya haya descargado.

## Funciones principales

* Registro de entrada, salida y presencia laboral.
* Tareas simultáneas con metas, fechas límite, notas y contadores independientes.
* Archivos de evidencia y consulta de adjuntos desde la jornada.
* Envío a revisión, devolución con motivo y aprobación final.
* Mapa con dependencias múltiples y organización con vista previa.
* Historial de tareas finalizadas.
* Chat, anuncios, gestión de cuentas y plantillas según el perfil.

## Documentación

La aplicación está disponible en [TimeFlow en Railway](https://timeflow-production-929b8da6.up.railway.app/). El dominio principal [timeflowchile.cl](https://timeflowchile.cl/) está activo con HTTPS válido. Para publicar la aplicación completa en Railway, consultar la [guía de despliegue](Documentacion/Actual/RAILWAY_V0.5.23.md).

* [Manual de usuario con instalación y uso](Documentacion/Sprint7/Manual_de_usuario_TimeFlow.docx)
* [Informe de avance del Sprint 7](Documentacion/Sprint7/Informe_Avance_Sprint7_TimeFlow.docx)
* [Product Backlog actualizado](Documentacion/Actual/Product_Backlog_TimeFlow_V0.5.23.docx)
* [Guías y planillas complementarias](Documentacion/Complementaria/)
* [Plan del Sprint 7](Documentacion/Sprint7/TimeFlow_Sprint_Backlog_7.docx)
* [Comprobaciones de esta actualización del repositorio](Documentacion/Sprint7/Revision_repositorio.md)
* [Informe de cierre del Sprint 6](Documentacion/Sprint6/Informe_Cierre_Sprint6_TimeFlow_V0.5.23.docx)
* [Organización de backend y frontend](Documentacion/Actual/ORGANIZACION_BACKEND_FRONTEND.md)
* [Índice de documentación del paquete](Documentacion/INDICE.md)

Los documentos y las evidencias de versiones anteriores se conservan como antecedentes. Sus resultados y estados describen el momento en que se registraron. Esta actualización del repositorio no declara completados los demás entregables ni el ensayo de la defensa del Sprint 7.

## Pruebas y compilación

Desde `frontend`, con Node.js y npm disponibles:

```powershell
npm ci
npm run test:sprint5
npm run build
```

El nombre `test:sprint5` se conserva por compatibilidad y ejecuta las pruebas disponibles en `frontend/tests`.

Desde `backend`, con Java 21 disponible:

```powershell
.\mvnw.cmd test
.\mvnw.cmd package
```

Estas comprobaciones automáticas no sustituyen una revisión completa de la instalación, la interfaz y la integración con MySQL.

## Archivos locales

No publiques `config_local.bat`, archivos privados de entorno, contraseñas, claves, bases de datos ni respaldos. `.gitignore` también excluye `node_modules`, `dist`, `target`, herramientas descargadas y registros locales. Los ejemplos de configuración permitidos no contienen claves reales.

Para revisar la instalación, conserva el registro de diagnóstico en el equipo y comunica el error sin compartir las claves locales.


## Revisión del 1 de diciembre de 2026

La página publicada usa el nombre TimeFlow y su icono TF. El Product Backlog edición 1.5 actualiza criterios de archivos, historial, desactivación y perfiles del mapa. El manual indica 25 archivos y 300 MB por tarea. Las planillas conservan las fórmulas y la aceptación pendiente.

El documento 08 Revisión de alineación y modelos TimeFlow, en Documentacion/Complementaria, responde a los 43 puntos de la revisión recibida e incluye modelos actuales y mejoras incorporadas retrospectivamente. La presentación corregida está en Documentacion/Sprint7/Presentacion_final_TimeFlow.pptx. Los acuerdos de roles, las reuniones, la evaluación de uso y la aceptación formal mantienen sus pendientes reales.
