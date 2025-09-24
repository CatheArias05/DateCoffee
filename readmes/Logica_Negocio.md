# ☕ Lógica del Negocio DateCoffee

<p align="center">
  <img src="../assets/DateCoffee.png" alt="DateCoffee Logo" width="300" />
</p>

<p align="center">
  <strong>🔬 Sistema Backend Especializado en Análisis de Fermentación del Café</strong>
</p>

---

## 🌟 1. Idea de Negocio y Actividades

El negocio definido es **DateCoffee**, un sistema backend especializado en el **análisis de fermentación del café**. Su objetivo es brindar a **caficultores**, **cooperativas** y **laboratorios** una plataforma tecnológica para **gestionar datos experimentales**, ejecutar **pruebas estadísticas** y **generar informes automáticos** sobre los tratamientos de fermentación.

### 🎯 **Actividades Principales del Negocio**

| 🔧 **Funcionalidad** | 📋 **Descripción** |
|----------------------|-------------------|
| 👥 **Gestión de usuarios** | Registro, autenticación y control de roles |
| 📊 **Ingreso de datos** | Carga manual o masiva (Excel/CSV) de tratamientos, réplicas y resultados |
| 🧪 **Procesamiento estadístico** | Ejecución de pruebas (Shapiro, Levene, ANOVA y Duncan) |
| 📄 **Generación de informes** | Informes descargables (PDF, Excel) por cada prueba realizada |
| 📧 **Notificación por correo** | Envío de reportes o confirmaciones al usuario |

> 🔎 **Nota importante**: En esta aplicación de **vía abierta**, los roles de **usuario** y **administrador** tendrán los **mismos permisos**. No existe restricción diferenciada de acciones, ambos pueden acceder y ejecutar todas las funcionalidades.

---

## 🗺️ 2. Definición de Rutas API (Usuario y Admin)

### 🔐 **Rutas de Autenticación**
| 🌐 **Método** | 🛣️ **Ruta** | 📝 **Descripción** |
|---------------|-------------|-------------------|
| `POST` | `/auth/register` | 📝 Registro de usuario |
| `POST` | `/auth/login` | 🔑 Inicio de sesión y generación de token |
| `POST` | `/auth/logout` | 🚪 Cierre de sesión |

### 👥 **Rutas de Usuarios**
| 🌐 **Método** | 🛣️ **Ruta** | 📝 **Descripción** |
|---------------|-------------|-------------------|
| `GET` | `/users/me` | 👤 Ver perfil propio |
| `PATCH` | `/users/me` | ✏️ Actualizar perfil propio |
| `GET` | `/users` | 📋 Listar todos los usuarios |
| `PATCH` | `/users/:id` | 🔧 Modificar rol o estado de un usuario |
| `DELETE` | `/users/:id` | 🗑️ Eliminar usuario |

### 📊 **Rutas de Datos**
| 🌐 **Método** | 🛣️ **Ruta** | 📝 **Descripción** |
|---------------|-------------|-------------------|
| `POST` | `/datos/upload` | 📤 Carga masiva de datos (Excel/CSV) |
| `POST` | `/datos/manual` | ✍️ Registro manual de tratamiento, réplica y resultado |
| `GET` | `/datos` | 🔍 Consultar datos cargados (por filtros) |
| `PATCH` | `/datos/:id` | ✏️ Actualizar registro |
| `DELETE` | `/datos/:id` | 🗑️ Eliminar registro |

### 🧪 **Rutas de Pruebas Estadísticas**
| 🌐 **Método** | 🛣️ **Ruta** | 📝 **Descripción** |
|---------------|-------------|-------------------|
| `POST` | `/pruebas/shapiro` | 📈 Ejecutar prueba de normalidad |
| `POST` | `/pruebas/levene` | 📊 Ejecutar prueba de homogeneidad de varianzas |
| `POST` | `/pruebas/anova` | 🔬 Ejecutar prueba ANOVA |
| `POST` | `/pruebas/duncan` | 📋 Ejecutar prueba Duncan |
| `GET` | `/pruebas/:id/informe` | 📄 Obtener informe asociado a la prueba |

### 📧 **Rutas de Email**
| 🌐 **Método** | 🛣️ **Ruta** | 📝 **Descripción** |
|---------------|-------------|-------------------|
| `POST` | `/email/send` | 📨 Enviar correo con informe o notificación |
| `GET` | `/email/history` | 📚 Consultar historial de correos enviados |

---

## 🗄️ 3. Entidades de la Base de Datos

Las **entidades principales** del sistema y sus relaciones son:

### 👤 **Usuario**
```sql
- id: Primary Key
- nombre: String
- email: String (único)
- password: String (encriptado)
- rol: Enum (USER/ADMIN)
- estado: Boolean
- createdAt: DateTime
```
**Relaciones**: Un usuario puede cargar datos, ejecutar pruebas y recibir emails.

### 🔐 **Autenticador**
```sql
- Maneja tokens y sesiones seguras para cada usuario
- Relación: 1:1 con Usuario
```

### 📊 **Datos**
```sql
- id: Primary Key
- tratamiento: String
- replica: Number
- resultado: Number
- fuente: Enum (MANUAL/ARCHIVO)
- usuarioId: Foreign Key
```
**Relaciones**: N:1 con Usuario (cada usuario carga muchos datos).

### 🧪 **Pruebas**
```sql
- id: Primary Key
- tipo: Enum (Shapiro, Levene, ANOVA, Duncan)
- resultado: JSON
- conclusion: String
- usuarioId: Foreign Key
```
**Relaciones**: 
- N:M con Datos (una prueba usa varios datos, y los mismos datos pueden usarse en distintas pruebas)
- 1:1 con un Informe

### 📧 **Email**
```sql
- id: Primary Key
- asunto: String
- contenido: Text
- fechaEnvio: DateTime
- estado: Enum (ENVIADO/PENDIENTE/ERROR)
- usuarioId: Foreign Key
```
**Relaciones**: 
- N:1 con Usuario
- Puede estar vinculado a un informe de prueba

---

<p align="center">
  <strong>☕ DateCoffee - Transformando la industria del café a través de la tecnología ☕</strong>
</p>
