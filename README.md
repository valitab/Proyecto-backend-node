# Proyecto de API REST - Desarrollo Backend con Node.js y Express

**Nombre:** Paola Valeria Burgos Pomacusi

Este es un proyecto de API REST desarrollado en Node.js, utilizando Express como framework web de backend y Sequelize como ORM para la base de datos PostgreSQL.

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado lo siguiente en tu sistema local:

- [Node.js](https://nodejs.org/) (versión recomendada: 16.x o superior)
- [PostgreSQL](https://www.postgresql.org/) (para la base de datos)

## ⚙️ Instalación

Sigue estos pasos para instalar y configurar el proyecto en tu entorno de desarrollo:

1. **Clona el repositorio** o navega hasta el directorio raíz del proyecto:
   ```bash
   cd proye
   ```

2. **Instala las dependencias** de Node.js ejecutando:
   ```bash
   npm install
   ```

3. **Configura las variables de entorno**:
   - En la raíz del proyecto, copia el archivo de ejemplo `.env.sample` y renómbralo a `.env`:
     ```bash
     cp .env.sample .env
     ```
   - Abre el archivo `.env` con tu editor de texto y ajusta las credenciales de PostgreSQL (`DB_USER`, `DB_PASSWORD`, etc.) según tu entorno local:

     ```env
     PORT=3000
     
     DB_HOST=localhost
     DB_USER=postgres
     DB_PASSWORD=postgres
     DB_DATABASE=diplomado_db
     DB_DIALECT=postgres
     DB_USE_SSL=false
     
     BCRYPT_SALT_ROUNDS=10
     
     JWT_SECRET=secret
     JWT_EXPIRES_SECOND=15*60
     ```

4. **Crea la base de datos**:
   - Abre tu cliente de base de datos PostgreSQL (pgAdmin, DBeaver, o consola).
   - Crea una base de datos vacía con el nombre que especificaste en el archivo `.env` (por defecto: `diplomado_db`).
   - *Nota:* No es necesario crear tablas manualmente. Al arrancar la aplicación, Sequelize se encargará de sincronizar y crear las tablas necesarias en la base de datos.

## 🚀 Ejecutar el proyecto (Levantar el Servidor)

Una vez que tengas las dependencias instaladas y la configuración lista, puedes levantar el proyecto:

**Modo Desarrollo** (Usa el flag `--watch` de Node para reiniciarse automáticamente cuando detecta cambios en el código):
```bash
npm run start:dev
```

**Modo Producción**:
```bash
npm start
```

Si todo está configurado correctamente, verás en la consola un mensaje indicando que el servidor está escuchando:
```bash
[INFO]: Servidor corriendo en port 3000
```

## 🛠️ Tecnologías Utilizadas

- **Express**: Framework principal para crear el servidor y manejar las rutas.
- **Sequelize**: ORM para gestionar la base de datos SQL de forma más sencilla.
- **pg** y **pg-hstore**: Drivers nativos para conectarse a PostgreSQL.
- **Bcrypt**: Para encriptado seguro de contraseñas.
- **jsonwebtoken (JWT)**: Para la autenticación y seguridad de los endpoints.
- **Joi**: Para la validación de la información de entrada en los endpoints.
- **Pino y Morgan**: Para el registro y manejo de logs informativos y de peticiones.
- **Dotenv**: Para el manejo seguro de variables de entorno.
