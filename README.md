# Vivienda Perfecta

Sistema de gestión inmobiliaria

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

Primero se ejecuta `schema.sql` (crea la base de datos y las tablas) y después `seeds.sql` (inserta los datos de prueba).

**Opción A: desde la terminal**

```bash
mysql -u root -p -e "source database/schema.sql"
mysql -u root -p -e "source database/seeds.sql"
```

**Opción B: desde MySQL Workbench**

1. Abrir el archivo `database/schema.sql` y ejecutarlo con el botón del rayo ⚡.
2. Abrir el archivo `database/seeds.sql` y ejecutarlo de la misma forma.

> **Nota:** si la base de datos ya existía y se quiere instalar de nuevo desde cero, primero se debe ejecutar:
> ```sql
> DROP DATABASE IF EXISTS vivienda_perfecta_db;
> ```
