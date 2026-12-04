# Vivienda Perfecta

Sistema de gestión inmobiliaria desarrollado como trabajo final de **Programación II (Cliente / Servidor)**

Permite administrar los inmuebles (viviendas, locales comerciales y fincas) de la cadena de agencias inmobiliarias *Vivienda Perfecta*, organizados por ciudades y zonas, con inicio de sesión seguro y permisos según el rol del usuario


## Grupo 5

**Integrantes**

- Mariana Buitrago
- Isabela Marín
- Laura Sofía Quintero


## Funcionalidades

- **Inicio de sesión y registro:** Las contraseñas se guardan cifradas con bcrypt y, al ingresar, el sistema genera un token JWT que dura 8 horas. Incluye cierre de sesión
- **Dashboard:** Muestra el total de inmuebles, clientes y visitas, además de gráficas de inmuebles por ciudad y por tipo
- **Gestión de inmuebles (CRUD):** Permite listar, ver el detalle, crear, editar y eliminar inmuebles (viviendas, locales y fincas)
- **Búsqueda y filtros:** Se pueden buscar inmuebles por código, dirección o descripción, y filtrar por tipo, estado, ciudad y precio máximo
- **Confirmaciones con SweetAlert2:** Antes de crear, editar o eliminar, el sistema pide confirmación
- **Permisos por rol:** Cada usuario puede hacer ciertas acciones según su rol (usuario, moderador o administrador)

## Tecnologías

| Capa | Tecnologías utilizadas |
|---|---|
| Frontend | React, Vite, TailwindCSS, React Router, Axios, SweetAlert2, Lucide React, Recharts |
| Backend | Node.js, Express, bcrypt, jsonwebtoken, mysql2, cors, dotenv |
| Base de datos | MySQL 8 |


## Estructura del proyecto

```
Vivienda-Perfecta/
├── backend/
│   ├── config/          
│   ├── controllers/     
│   ├── middleware/      
│   ├── routes/          
│   ├── .env.example     
│   ├── server.js        
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/  
│   │   ├── context/     
│   │   ├── pages/       
│   │   ├── services/    
│   │   └── App.jsx      
│   └── package.json
├── database/
│   ├── schema.sql       
│   ├── seeds.sql        
│   └── ER(Vivienda-Perfecta).png  
└── README.md
```


## Requisitos previos

Antes de instalar el proyecto debe tener:

| Herramienta | Versión | Descarga |
|---|---|---|
| Node.js | 20.19 o superior (recomendado 22 LTS) | https://nodejs.org |
| MySQL Server | 8.x | https://dev.mysql.com/downloads/ |
| Git | Cualquier versión reciente | https://git-scm.com |
| MySQL Workbench (opcional) | 8.x | https://dev.mysql.com/downloads/workbench/ |

Para verificar que están instalados, ejecuta en la terminal:

```bash
node -v
npm -v
mysql --version
```


## Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/QuinteroLauu/Vivienda-Perfecta.git
cd Vivienda-Perfecta
```

### 2. Crear la base de datos

Primero se ejecuta `schema.sql` (crea la base de datos y las tablas) y después `seeds.sql` (inserta los datos de prueba)

**Opción A: desde la terminal**

```bash
mysql -u root -p -e "source database/schema.sql"
mysql -u root -p -e "source database/seeds.sql"
```

**Opción B: desde MySQL Workbench**

1. Abrir el archivo `database/schema.sql` y ejecutarlo con el botón del rayo
2. Abrir el archivo `database/seeds.sql` y ejecutarlo de la misma forma

> **Nota:** si la base de datos ya existía y se quiere instalar de nuevo desde cero, primero se debe ejecutar:
> ```sql
> DROP DATABASE IF EXISTS vivienda_perfecta_db;
> ```


### 3. Configurar y ejecutar el backend

Entrar a la carpeta del backend e instalar las dependencias:

```bash
cd backend
npm install
```

Crear el archivo `.env` copiando la plantilla:

```bash
cp .env.example .env
```

> En Windows (CMD) se usa: `copy .env.example .env`

Abrir el archivo `.env` y completar los datos:

```env
PORT=3001
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_contraseña_de_mysql
DB_NAME=vivienda_perfecta_db
JWT_SECRET=una_clave_secreta_larga
```

| Variable | Descripción |
|---|---|
| `PORT` | Puerto donde corre el backend |
| `DB_HOST` | Dirección del servidor MySQL |
| `DB_USER` | Usuario de MySQL |
| `DB_PASSWORD` | Contraseña de MySQL |
| `DB_NAME` | Nombre de la base de datos |
| `JWT_SECRET` | Clave para firmar los tokens de sesión (obligatoria, sin ella el login no funciona) |

Iniciar el servidor:

```bash
npm run dev
```

Si todo está bien, en la consola aparece:

```
Servidor corriendo en http://localhost:3001
Conexión exitosa a MySQL (vivienda_perfecta_db)
```

### 4. Ejecutar el frontend

En **otra terminal** (sin cerrar la del backend), ubicada en la carpeta principal del proyecto:

```bash
cd frontend
npm install
npm run dev
```

Abrir en el navegador: **http://localhost:5173**

### 5. Crear un usuario e iniciar sesión

Los datos de prueba no incluyen usuarios, así que hay que crear uno:

1. En la pantalla de inicio de sesión, hacer clic en **Regístrate aquí**
2. Escribir un usuario y una contraseña, y elegir el rol **Admin** para tener acceso a todas las funciones
3. Iniciar sesión con ese usuario


## Roles y permisos

| Acción | Usuario | Moderador | Admin |
|---|:---:|:---:|:---:|
| Ver el dashboard | Sí | Sí | Sí |
| Ver la lista y el detalle de inmuebles | Sí | Sí | Sí |
| Crear inmuebles | No | Sí | Sí |
| Editar inmuebles | No | Sí | Sí |
| Eliminar inmuebles | No | No | Sí |
| Gestionar usuarios | No | No | Sí |


## Endpoints de la API

URL base: `http://localhost:3001/api`

Todas las rutas, excepto registro e inicio de sesión, necesitan el token en el encabezado: `Authorization: Bearer <token>`

### Autenticación

| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| POST | `/auth/register` | Público | Registrar un usuario |
| POST | `/auth/login` | Público | Iniciar sesión y obtener el token |
| GET | `/auth/perfil` | Con sesión | Ver los datos del usuario |

### Inmuebles

| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| GET | `/inmuebles` | Con sesión | Listar inmuebles (acepta filtros) |
| GET | `/inmuebles/:id` | Con sesión | Ver el detalle de un inmueble |
| POST | `/inmuebles` | Admin, Moderador | Crear un inmueble |
| PUT | `/inmuebles/:id` | Admin, Moderador | Editar un inmueble |
| DELETE | `/inmuebles/:id` | Admin | Eliminar un inmueble |

### Otros

| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| GET | `/dashboard/metricas` | Con sesión | Datos para las tarjetas y gráficas del dashboard |
| GET | `/catalogos/municipios` | Con sesión | Lista de ciudades |
| GET | `/catalogos/barrios` | Con sesión | Lista de zonas |
| GET | `/catalogos/generales` | Con sesión | Tipos, estados, agencias y clientes para los formularios |
| GET | `/usuarios` | Admin | Listar usuarios |
| PUT | `/usuarios/:id/rol` | Admin | Cambiar el rol de un usuario |
| DELETE | `/usuarios/:id` | Admin | Eliminar un usuario |


## Modelo de datos

![Diagrama entidad-relación](database/ER%28Vivienda-Perfecta%29.png)

La base de datos `vivienda_perfecta_db` tiene 18 tablas:

| Grupo | Tablas |
|---|---|
| Organización | ciudades, zonas, agencias, agentes, telefonos_agentes, facturacion_agentes |
| Clientes | clientes, agencia_cliente, preferencias, preferencias_ciudades, preferencias_zonas |
| Inmuebles | inmuebles, viviendas, locales, fincas |
| Actividad | visitas, reservas |
| Seguridad | usuarios |


## Uso de Inteligencia Artificial

Durante la elaboración del proyecto se usaron herramientas de IA como apoyo
