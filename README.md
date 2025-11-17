# Juego de Preguntas y Respuestas con Tablero

> Proyecto educativo: juego de preguntas y respuestas con tablero y comunicación en tiempo real (Socket.IO).

**Descripción**
- **Proyecto**: Juego multijugador con tablero, generación de códigos para partidas y comunicación en tiempo real.
- **Tecnologías**: `Node.js`, `Express`, `Socket.IO`, `MongoDB` (Mongoose).

**Estructura principal**
- `app/`: código de servidor (controladores, rutas, `index.js`).
- `data/`: archivos JSON estáticos usados para pruebas (`partidas.json`, `preguntas.json`).
- `public/`: recursos estáticos (imágenes, css, js cliente).
- `views/`: páginas HTML (`ingreso.html`, `juego.html`).

**Requisitos**
- Node.js (>= 16 recomendado)
- MongoDB local o Atlas

**Instalación y ejecución**
1. Instalar dependencias:
```powershell
npm install
```
2. Crear un archivo `.env` copiando `.env.example` y rellenando `MONGO_URI` (no lo subas al repo):
```powershell
Copy-Item .env.example .env
# luego editar .env y poner MONGO_URI con tus datos
```
3. Ejecutar la app:
```powershell
npm start
# o en desarrollo (requiere nodemon):
npm run dev
```

**Variables de entorno**
- `MONGO_URI`: cadena de conexión a MongoDB (local o Atlas).
- `PORT`: puerto donde escuchará la app (por defecto `3000`).

**Rutas HTTP principales**
- `GET /` : página de ingreso (`views/ingreso.html`).
- `GET /nueva-partida` : abre la vista del juego (`views/juego.html`).
- `GET /codigo-aleatorio` : genera y guarda un código de partida de 4 dígitos (en `data/partidas.json`).
- `GET /generar_numero` : devuelve un número aleatorio para el dado.
- `GET /validar_codigo/:codigo` : valida si existe una partida con ese código (controlador).
- `POST /guardarPartida` : guarda una partida nueva (controlador).
- `GET /getTablero/:codigoPartida` : obtiene el tablero de la partida.
- `POST /agregarJugador/:codigoPartida` : agrega un jugador a la partida.

**Eventos Socket.IO**
- `mensaje`: (cliente -> servidor) para tirar el dado; servidor emite `mensaje` con objeto `{partida, preg, id}`.
- `respuesta`: (cliente -> servidor) para enviar respuesta a pregunta; servidor emite `exitoFalla` con `{cod,id,valida}`.
- `ficha`: (cliente -> servidor) para mover/enviar ficha; servidor re-emite `ficha`.

**Datos / persistencia**
- Para desarrollo el proyecto usa archivos JSON en `data/` y también soporte para MongoDB a través de Mongoose.