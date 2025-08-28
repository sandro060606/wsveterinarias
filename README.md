# Procedimientos a Realizar

1. Crear la BD y tabla

```sql
CREATE DATABASE veterinarias;
USE veterinarias;

CREATE TABLE mascotas(
	id		INT AUTO_INCREMENT PRIMARY KEY,
    nombre 	VARCHAR(40)				NOT NULL,
    tipo	ENUM('Perro','Gato')	NOT NULL,
    raza	VARCHAR(40)				NOT NULL,
    color	VARCHAR(40)				NOT NULL,	
    peso	DECIMAL(5,2)			NOT NULL,
    genero	ENUM('Hembra','Macho')	NOT NULL
)ENGINE = INNODB;
```
2. Abrir VSCode y seleccionar una carpeta (proyecto)
3. Ejecutar el siguiente comando (debe tener instalado NODEJS):
```
npm init -y
```
Ahora ya tenemos un proyecto para el entorno NodeJS

4. Instalar las dependencias
```
npm install express mysql2 dotenv
```

5. Crear un Archivo .env en la reaiz del proyecto y agregar:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_DATABASE=
DB_PORT=3306
PORT=3000
```

6. Desarrollo db.js > app.js
7. Ejecutar escriba en la consola:

```
node app.js 
```
8. Se instala el Siguiente Comando (Recargar la Pagina)
```
npm install nodemon -g
```
9. Se ejecuta
```
nodemon app.js
```