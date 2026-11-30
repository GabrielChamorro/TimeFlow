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
