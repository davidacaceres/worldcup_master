
# 🏆 Mundial Master - Plataforma de Pronósticos Deportivos

**Mundial Master** es una aplicación web Full-Stack diseñada para gestionar torneos de pronósticos (quinielas, prodes o pollas) de la Copa Mundial de Fútbol. Combina una interfaz moderna y reactiva con actualizaciones en tiempo real mediante WebSockets.

---

# 📖 Manual de Usuario

## 🎯 Objetivo del Juego
El objetivo es acumular la mayor cantidad de puntos prediciendo los resultados de los partidos del mundial. Compites contra otros usuarios en una tabla de clasificación global.

## 📝 Reglas de Puntuación
El sistema otorga puntos automáticamente al finalizar cada partido según la precisión de tu pronóstico:

1.  **Resultado Exacto (5 Puntos):**
    *   Tu pronóstico coincide exactamente con el marcador final.
    *   *Ejemplo:* Pronosticaste 2-1 y el partido terminó 2-1.
2.  **Ganador/Empate Correcto (3 Puntos):**
    *   Acertaste quién ganaba o si era empate, pero no el marcador exacto.
    *   *Ejemplo:* Pronosticaste 2-0 (Gana Local) y el partido terminó 1-0 (Gana Local).
3.  **Acierto Parcial (1 Punto):**
    *   Acertaste la cantidad de goles de uno de los dos equipos.
    *   *Ejemplo:* Pronosticaste 1-1 y el partido terminó 1-3 (Acertaste el 1 del local).
4.  **Sin Puntos (0 Puntos):**
    *   No acertaste ni el ganador ni goles parciales.

## 👤 Perfiles de Usuario

### 1. Usuario Jugador
*   **Registro/Login:** Puede crear una cuenta (requiere aprobación si el dominio del correo no es automático) o iniciar sesión.
*   **Pronósticos:** Puede ingresar o editar sus pronósticos hasta antes de que el partido comience o sea bloqueado.
*   **Ranking:** Visualización en tiempo real de la tabla de posiciones.
*   **Estadísticas:** Al hacer clic en una bandera o nombre de equipo, se abre una ficha con la historia del país en mundiales.
*   **En Vivo:** Recibe notificaciones y actualizaciones de resultados sin recargar la página.

### 2. Administrador
*   **Gestión de Partidos:** Puede crear, eliminar y editar partidos.
*   **Carga de Resultados:** Puede ingresar los goles reales del partido.
*   **Cierre de Partidos:** Al marcar un partido como "Finalizado", el sistema calcula los puntos de todos los usuarios y actualiza el ranking automáticamente.
*   **Aprobación de Usuarios:** Puede aprobar cuentas nuevas manualmente desde el panel de control.
*   **Mensajes Globales:** Puede enviar notificaciones tipo "Toast" a todos los usuarios conectados.

---

# 💻 Manual de Desarrollador

## 🛠️ Stack Tecnológico

### Frontend
*   **React 18:** Librería de UI.
*   **Vite:** Empaquetador y servidor de desarrollo rápido.
*   **TypeScript:** Tipado estático para mayor robustez.
*   **Tailwind CSS:** Framework de estilos "utility-first".
*   **Socket.IO Client:** Para comunicación en tiempo real.

### Backend
*   **Node.js & Express:** Servidor REST API.
*   **Socket.IO Server:** Gestión de eventos en tiempo real (goles, finalización de partidos).
*   **Prisma ORM:** Abstracción de base de datos (por defecto configurado con SQLite, compatible con PostgreSQL/MySQL).
*   **JWT:** Autenticación segura basada en tokens.

### Infraestructura
*   **Docker:** Contenedorización de la aplicación completa.
*   **Docker Compose:** Orquestación de servicios.

---

## 🚀 Instalación y Ejecución Local

### Prerrequisitos
*   Node.js (v18 o superior)
*   NPM
*   Docker (Opcional, recomendado para producción)

### Pasos para Desarrollo (Sin Docker)

1.  **Instalar dependencias:**
    Ejecuta en la raíz del proyecto:
    ```bash
    npm install
    ```

2.  **Configurar Base de Datos:**
    Genera el cliente de Prisma (usa SQLite por defecto):
    ```bash
    npx prisma generate
    npx prisma db push
    ```

3.  **Iniciar la aplicación:**
    Necesitarás dos terminales:

    *Terminal 1 (Backend):*
    ```bash
    npm run server
    ```
    *El servidor correrá en http://localhost:3000*

    *Terminal 2 (Frontend):*
    ```bash
    npm run dev
    ```
    *La UI correrá en http://localhost:5173*

---

## 🐳 Ejecución con Docker (Producción/Fácil)

Esta es la forma recomendada para desplegar o probar la aplicación completa con un solo comando.

1.  **Construir y levantar:**
    ```bash
    docker-compose up --build
    ```

2.  **Acceder:**
    La aplicación estará disponible en: [http://localhost:3000](http://localhost:3000)

    *Nota: En modo Docker, el servidor Node.js sirve tanto la API como los archivos estáticos del Frontend compilado.*

---

## 📂 Estructura del Proyecto

*   **`/server`**: Lógica del Backend.
    *   `/controllers`: Controladores de rutas.
    *   `/services`: Lógica de negocio (Cálculo de puntos, Auth).
    *   `/prisma`: Esquema de base de datos (`schema.prisma`).
*   **`/src`**: Código fuente del Frontend.
    *   `/components`: Componentes React reutilizables.
    *   `/hooks`: Custom hooks para consumo de API.
    *   `/services`: Cliente Socket.IO y abstracción de Fetch.
*   **`/public/assets`**: Recursos estáticos (Fuentes locales, imágenes) para funcionamiento Offline.
*   **`Dockerfile`**: Configuración multi-stage para construir Frontend y configurar Backend.

---

## 🔑 Credenciales por Defecto (Seed Data)

Si la base de datos está vacía, el sistema puede inicializar usuarios de prueba (ver `server/services/authService.js` para lógica de admin):

*   **Administrador:**
    *   Usuario: `admin`
    *   Contraseña: `admin`
*   **Usuario Estándar:**
    *   Usuario: `user`
    *   Contraseña: `user`

## ⚙️ Variables de Entorno (.env)

| Variable | Descripción | Valor por Defecto |
|----------|-------------|-------------------|
| `PORT` | Puerto del servidor backend | `3000` |
| `JWT_SECRET` | Llave para firmar tokens | `super-secret...` |
| `ALLOWED_EMAIL_DOMAINS` | Dominios que se auto-aprueban al registrarse | `mundialmaster.com,gmail.com` |

## 📡 API Endpoints Principales

*   `POST /api/login`: Iniciar sesión.
*   `GET /api/matches`: Obtener lista de partidos.
*   `POST /api/predictions`: Crear/Actualizar predicción.
*   `GET /api/users`: Obtener ranking global.
*   `POST /api/admin/matches/:id/result`: (Admin) Cargar resultado y calcular puntos.

## 🔌 Eventos Socket.IO

*   `match_finished`: Se emite cuando un admin cierra un partido. Actualiza el ranking y muestra modal de resultados en vivo.
*   `toast_message`: Mensajes administrativos emergentes.
*   `online_users_update`: Lista de usuarios conectados actualmente.
