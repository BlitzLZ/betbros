# betbros

API de betbros en Node.js (>= 20) con Express.

## Arrancar

```bash
npm install
npm start          # escucha en PORT (3000 si no se indica)
npm run dev        # recarga al cambiar el código (node --watch)
npm test           # tests con Jest + supertest
```

Para otro puerto: `PORT=4000 npm start` (ver `.env.example`).

## Endpoints

- `GET /health` → `200 { "status": "ok", "timestamp": "<ISO>", "uptime": <segundos> }`

## Arquitectura (`src/`)

- `domain/`: entidades puras (`HealthStatus`). No importa nada de otras capas.
- `application/`: casos de uso (`GetHealthStatus`). Solo depende de `domain`.
- `presentation/`: rutas y controladores HTTP. Llaman a los casos de uso.
- `infrastructure/`: configuración (`PORT`) y servidor; monta la app.
