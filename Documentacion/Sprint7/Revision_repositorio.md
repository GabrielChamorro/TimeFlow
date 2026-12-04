# Revisión del repositorio para Sprint 7

Fecha: 26 de noviembre de 2026.

## Versión preparada

Se actualizó la versión 0.5.0 del repositorio a las fuentes V0.5.23-SNAPSHOT incluidas en `TimeFlow_V0.5.23_Backend_Frontend_Ordenados.zip`. Se mantuvo la organización del paquete con backend y frontend separados, los SQL y los auxiliares en sus carpetas correspondientes.

Se incorporaron el manual de usuario de 23 páginas, el plan del Sprint 7 y el informe de cierre del Sprint 6. El README describe el instalador principal y el inicio de ambos servidores. No se incorporó el PDF anterior del manual porque no corresponde a la última revisión.

## Comprobaciones realizadas en esta actualización

| Comprobación | Resultado |
| --- | --- |
| Pruebas del frontend con `node --test tests/*.test.mjs` | 112 aprobadas, sin fallos |
| Compilación del frontend con `npm run build` | Correcta, Vite 8.2.6 |
| Pruebas del backend con `mvnw.cmd -o test` | 169 aprobadas, sin fallos ni errores |
| Revisión de enlaces locales del README | Destinos presentes |
| Comparación del manual incluido | Idéntico al Word actualizado del trabajo del Sprint 7 |
| Revisión de archivos a publicar | Sin configuración local privada, dependencias descargadas, JAR, dist ni target |
| Búsqueda de firmas de claves y tokens en los archivos a publicar | Sin coincidencias con los patrones revisados |

Las pruebas utilizaron Node.js 24.22.3 y Java 21.0.12.1 disponibles en el entorno de revisión. Esta ejecución de pruebas no cambia la comprobación de parches de Java y MySQL que realiza el instalador del proyecto.

No se ejecutó el instalador completo ni se hicieron operaciones sobre una base de datos real. Las pruebas automáticas del backend utilizaron sus dobles de prueba. Esta revisión no sustituye la comprobación manual de instalación, el ensayo de la defensa ni la aceptación completa del Sprint 7.

## Archivos conservados y excluidos

Se conservaron las evidencias históricas del ZIP que no están excluidas por las reglas de Git. Sus fechas, resultados y estados corresponden a las ejecuciones originales.

Se excluyen las compilaciones y las dependencias que se regeneran desde las fuentes. Las configuraciones privadas y los respaldos permanecen fuera del repositorio. El manual no contiene contraseñas de acceso y los ejemplos permitidos de entorno no contienen claves reales.

## Actualización de puertos del 30 de noviembre de 2026

Se incorporaron las fuentes modificadas de `TimeFlow_V0.5.23_Puertos_Personalizados.zip`. El frontend utiliza 15431 y el backend 18431. MySQL conserva 3306 y no se añadieron migraciones de base de datos.

Se actualizaron el README y la guía de puertos. Las evidencias anteriores se mantuvieron. Una revisión posterior del mismo día actualizó también los puertos del manual.

Las comprobaciones de esta actualización aprobaron 112 pruebas del frontend y 169 del backend. La compilación del frontend terminó correctamente. No se ejecutó el instalador completo ni se modificó una base MySQL real.

## Revisión documental del 30 de noviembre de 2026

Se revisaron la documentación Office y el Product Backlog del 27 de noviembre, las listas de los sprints 6 y 7 y el informe de cierre local. Se incorporaron el despliegue Railway, los puertos locales actuales y los permisos de evidencias. Las fechas del cierre local se conservaron.

El manual actualizado tiene 25 páginas. Complementaria contiene ocho documentos Word y dos planillas Excel. El informe de avance del Sprint 7 registra lo disponible y lo pendiente. La presentación final existe en otro lugar según lo informado por el responsable, sin dar por ejecutados los ensayos.

Las ejecuciones del 30 de noviembre registran 178 pruebas del backend y 112 del frontend aprobadas, además de una compilación del frontend correcta. Sus registros se conservaron en Evidencias/Sprint7/2026-11-30. No se repitieron las pruebas del programa al editar estos documentos.

Se revisaron las páginas renderizadas de Word, los índices, los enlaces y las vistas afectadas de Excel. Las fórmulas, validaciones y campos de aceptación de las planillas se conservaron. Las firmas, reuniones y resultados de participantes siguen pendientes de sus registros reales.

La aplicación está disponible en Railway. NIC Chile ya publicó los nuevos servidores del dominio propio. El dominio timeflowchile.cl quedó verificado, con HTTPS válido y las pruebas de publicación online listas a las 17:07 de Chile.

## Pruebas de publicación online listas

El 30 de noviembre de 2026 a las 17:07 de Chile se aprobaron cinco comprobaciones: página principal con HTTPS válido en el dominio propio, carga de su archivo principal, página principal con HTTPS válido en Railway, carga de su archivo principal y coincidencia del programa entregado por ambos accesos. Las cuatro solicitudes respondieron HTTP 200 y los archivos del programa tuvieron el mismo SHA256.

El registro está en Evidencias/Sprint7/2026-11-30/Pruebas_online_verificadas.json. RNF 2 queda comprobado online. Las capturas aportadas anteriormente conservan el uso con administrador y trabajador. Esta comprobación no modifica datos ni añade una prueba nueva con sesión. La recuperación de respaldos, el rendimiento, los casos operativos restantes y la aceptación formal mantienen sus propios pendientes.


## Actualización del 4 de diciembre de 2026

Código de interfaz comprobado: `17faf57`. El historial presenta filtros alineados, estados destacados, navegación y estados vacíos o de error. El mapa incluye cabeceras de dependencias, apertura del detalle sin resaltado y nuevas posiciones que evitan nodos ya ubicados.

Las 122 pruebas de interfaz y la compilación aprobaron. La comprobación de navegador cubrió administrador y trabajador con datos de ejemplo y respuestas controladas. La versión nueva se verificó por HTTPS en timeflowchile.cl. No se repitieron las pruebas del servidor ni las auditorías de seguridad. Las evidencias están en `Evidencias/Sprint7/2026-12-04`.

Se actualizaron el manual de 25 páginas, el informe y el backlog del Sprint 7. La presentación final es una copia exacta de la PPT definitiva recibida del responsable. El cierre del Sprint 6 conserva su carácter histórico. El ensayo, la evaluación de uso y la aceptación formal no se consideran realizados por esta actualización.
