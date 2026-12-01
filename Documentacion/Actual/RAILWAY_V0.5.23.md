# TimeFlow en Railway

El Dockerfile de la raíz compila la página y la incluye en el servidor Java. Ambos se publican en un mismo dominio HTTPS. La instalación de Windows conserva sus puertos y sus iniciadores.

## Servicio TimeFlow

Usar el repositorio completo, directorio raíz `/`, constructor Dockerfile y sin comandos personalizados de inicio o compilación. Mantener el servicio MySQL con su volumen.

Variables de TimeFlow:

```text
SPRING_PROFILES_ACTIVE=railway
DB_URL=jdbc:mysql://${{MySQL.MYSQLHOST}}:${{MySQL.MYSQLPORT}}/${{MySQL.MYSQLDATABASE}}?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
DB_USER=${{MySQL.MYSQLUSER}}
DB_PASSWORD=${{MySQL.MYSQLPASSWORD}}
JWT_SECRET=<clave privada aleatoria>
CORS_ALLOWED_ORIGINS=https://<dominio público de TimeFlow>
INITIAL_ADMIN_EMAIL=<correo del administrador>
INITIAL_ADMIN_PASSWORD=<contraseña privada del administrador>
```

La contraseña inicial requiere entre 8 y 64 caracteres, al menos una letra y un número. No guardar claves en GitHub. JWT_SECRET pertenece a TimeFlow. MySQL conserva sus variables propias.

El perfil railway escucha en todas las interfaces y utiliza PORT, proporcionado por Railway. Reconoce HTTPS detrás del proxy y exige el origen exacto de la página para iniciar sesión.

## Primera base vacía

El perfil crea las diez tablas de V0.5.23 antes de iniciar la aplicación. Al arrancar, también se prepara la tabla configuracion_equipo para conservar la preferencia de evidencias. La opción comienza desactivada y los siguientes despliegues conservan el valor guardado. El script utiliza CREATE TABLE IF NOT EXISTS y no incluye usuarios, contraseñas ni operaciones que borren datos. La primera cuenta se crea con las variables del administrador solo si no existen usuarios.

Este esquema está pensado para una base nueva. No sustituye las migraciones de una base antigua con tablas parciales. Los datos del computador no se transfieren automáticamente a Railway.

## Comprobación

Verificar que finalice la compilación, aparezca el inicio correcto de Spring y se creen las tablas. Abrir el dominio HTTPS, iniciar sesión con la cuenta inicial y comprobar una tarea y una jornada. No se considera verificado el despliegue solo porque el servicio indique Online.

## Estado del 30 de noviembre de 2026

La aplicación está disponible en https://timeflow-production-929b8da6.up.railway.app/. El puerto público de destino del servicio es 8080, asignado mediante PORT. El valor permitido de origen incluye la dirección Railway y https://timeflowchile.cl.

El dominio raíz timeflowchile.cl está agregado al servicio, sin añadir un dominio www. Cloudflare conserva el CNAME raíz hacia b7lycyqk.up.railway.app y el TXT de verificación proporcionado por Railway. Los registros del correo siguen dirigidos a su servidor anterior. NIC Chile ya publicó frida.ns.cloudflare.com y olof.ns.cloudflare.com. Railway ya verificó el dominio y el certificado HTTPS es válido. Las pruebas de publicación online quedaron listas el 30 de noviembre a las 17:07 de Chile.

Antes de considerar terminada la operación online deben registrarse el recorrido completo de ambos roles, la consulta compartida de evidencias activada y desactivada, y una recuperación de respaldo en destino. La cuenta Railway está en periodo de prueba, por lo que deben revisarse su consumo y continuidad sin inferir un costo mensual definitivo.

## Pruebas de publicación online listas

El 30 de noviembre de 2026 a las 17:07 de Chile se aprobaron cinco comprobaciones: página principal con HTTPS válido en el dominio propio, carga de su archivo principal, página principal con HTTPS válido en Railway, carga de su archivo principal y coincidencia del programa entregado por ambos accesos. Las cuatro solicitudes respondieron HTTP 200 y los archivos del programa tuvieron el mismo SHA256.

El registro está en Evidencias/Sprint7/2026-11-30/Pruebas_online_verificadas.json. RNF 2 queda comprobado online. Las capturas aportadas anteriormente conservan el uso con administrador y trabajador. Esta comprobación no modifica datos ni añade una prueba nueva con sesión. La recuperación de respaldos, el rendimiento, los casos operativos restantes y la aceptación formal mantienen sus propios pendientes.
