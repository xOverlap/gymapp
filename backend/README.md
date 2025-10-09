# Backend NestJS - GymApp

## Requisitos

- Node.js 20+
- PostgreSQL 14+
- Clave válida de OpenAI con acceso al modelo `gpt-5-nano`

## Configuración

1. Copia `env.example` a `.env` y ajusta los valores:

```
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=gymapp
POSTGRES_USER=postgres
POSTGRES_PASSWORD=change_me
PORT=4000
JWT_SECRET=super_secret_key
OPENAI_API_KEY=sk-xxxx
GPT_MODEL=gpt-5-nano
OPENROUTER_API_KEY=or-xxxx
OPENROUTER_SITE_URL=https://miapp.com
OPENROUTER_SITE_NAME=GymApp
OPENROUTER_IMAGE_MODEL=google/gemini-2.5-flash-image-preview
OPENROUTER_IMAGE_ASPECT_RATIO=1:1
```

- `OPENROUTER_API_KEY` habilita la generación de imágenes con Google Gemini a través de OpenRouter.
- `OPENROUTER_SITE_URL` y `OPENROUTER_SITE_NAME` son opcionales pero recomendadas para la telemetría de OpenRouter.
- `OPENROUTER_IMAGE_MODEL` permite personalizar el modelo de imágenes (por defecto `google/gemini-2.5-flash-image-preview`).
- `OPENROUTER_IMAGE_ASPECT_RATIO` ajusta el aspecto solicitado al modelo (por defecto `1:1`).

2. Instala dependencias:

```
npm install
```

3. Ejecuta el proyecto en desarrollo:

```
npm run start:dev
```

4. Compila para producción:

```
npm run build
npm run start
```

## Convenciones generales

- Base URL por defecto: `http://localhost:${PORT}`.
- Todos los endpoints (excepto `POST /signup` y `POST /auth/login`) requieren el header  
  `Authorization: Bearer <JWT>`.
- El backend responde en JSON y los errores siguen el formato `{ "statusCode": number, "message": string }`.

## Autenticación

| Método | Ruta            | Propósito                                   |
|--------|-----------------|---------------------------------------------|
| POST   | `/signup`       | Crear usuario y devolver JWT inicial        |
| POST   | `/auth/login`   | Autenticar usuario existente y emitir JWT   |

### POST `/signup`
- **Body esperado**
  ```json
  {
    "email": "usuario@dominio.com",
    "password": "Minimo8caracteres",
    "name": "Nombre Opcional"
  }
  ```
- **Respuesta**
  ```json
  {
    "access_token": "jwt...",
    "user": {
      "profile": { "id": "...", "email": "...", "name": "...", "createdAt": "..." },
      "stats": { "weight": 70, "height": 170, "goals": { ... } }
    }
  }
  ```
- **Notas**: inicializa metas por defecto y estadísticas básicas.

### POST `/auth/login`
- **Body esperado**
  ```json
  { "email": "usuario@dominio.com", "password": "Minimo8caracteres" }
  ```
- **Respuesta**: mismo formato que `/signup`.

## Perfil y métricas personales

| Método | Ruta      | Propósito                                     |
|--------|-----------|-----------------------------------------------|
| GET    | `/profile`| Recuperar perfil + métricas guardadas         |
| PUT    | `/stats`  | Actualizar objetivos y datos antropométricos  |

### GET `/profile`
- **Query**: sin parámetros.
- **Respuesta**
  ```json
  {
    "profile": { "id": "...", "email": "...", "name": "...", "createdAt": "..." },
    "stats": {
      "weight": 70,
      "height": 170,
      "age": 25,
      "gender": "no especificado",
      "goal": "mantenerse saludable",
      "activityLevel": "moderado",
      "mealsPerDay": 3,
      "equipment": [],
      "goals": { "calories": 2200, "protein": 165, ... },
      "exercisePreferences": {}
    }
  }
  ```

### PUT `/stats`
- **Body esperado** (todos opcionales, se fusionan con lo existente)
  ```json
  {
    "weightKg": 72.5,
    "heightCm": 175,
    "age": 29,
    "gender": "femenino",
    "goal": "definir",
    "activityLevel": "alto",
    "mealsPerDay": 4,
    "equipment": ["mancuernas", "banda"],
    "nutritionGoals": { "calories": 2100, "protein": 150 },
    "exercisePreferences": { "focus": "fuerza" }
  }
  ```
- **Respuesta**: mismo formato que `GET /profile`.

## Nutrición diaria

| Método | Ruta                | Propósito                                   |
|--------|---------------------|---------------------------------------------|
| GET    | `/nutrition/today`  | Obtener comidas registradas del día actual  |
| POST   | `/nutrition/meal`   | Añadir un item a una comida del día         |

### GET `/nutrition/today`
- **Respuesta**
  ```json
  {
    "date": "2025-11-17",
    "meals": {
      "breakfast": [{ "name": "Avena", "calories": 320, ... }],
      "lunch": [],
      "snack": [],
      "dinner": []
    }
  }
  ```

### POST `/nutrition/meal`
- **Body esperado**
  ```json
  {
    "mealType": "breakfast",
    "item": {
      "name": "Tostadas integrales",
      "calories": 250,
      "protein": 12,
      "carbs": 30,
      "fats": 8,
      "macros": { "fiber": 5 },
      "notes": "Agregar aguacate"
    }
  }
  ```
- **Respuesta**: snapshot actualizado idéntico a `GET /nutrition/today`.

## Workouts

| Método | Ruta        | Propósito                                |
|--------|-------------|------------------------------------------|
| GET    | `/workouts` | Listar entrenamientos registrados        |
| POST   | `/workouts` | Registrar un entrenamiento (payload libre) |

- **Body POST**: objeto libre (`Record<string, any>`) tal como lo envíe el frontend (ej. nombre, calorías, duración).
- **Respuesta GET**
  ```json
  {
    "workouts": [
      { "id": "...", "createdAt": "...", "name": "HIIT", "duration": 30 }
    ]
  }
  ```
- **Respuesta POST**
  ```json
  { "success": true, "workoutId": "..." }
  ```

## Progreso corporal

| Método | Ruta         | Propósito                                 |
|--------|--------------|-------------------------------------------|
| GET    | `/progress`  | Histórico de peso/medidas ordenado por fecha |
| POST   | `/progress`  | Registrar medición del día                |

- **Body POST** (todos opcionales, `date` default hoy):
  ```json
  { "date": "2025-11-17", "weight": 72.3, "bodyFat": 18.2, "muscleMass": 32.1 }
  ```
- **Respuesta GET**
  ```json
  { "progress": [{ "id": "...", "date": "2025-11-17", "weight": 72.3, ... }] }
  ```
- **Respuesta POST**: `{ "success": true, "entry": { ... } }`.

## Métricas diarias (agua, pasos, minutos activos)

| Método | Ruta            | Propósito                               |
|--------|-----------------|-----------------------------------------|
| GET    | `/daily-stats`  | Obtener métricas del día actual         |
| PUT    | `/daily-stats`  | Actualizar métricas del día             |

- **Body PUT**
  ```json
  { "water": 6, "steps": 8500, "activeMinutes": 42 }
  ```
- **Respuesta**
  ```json
  { "date": "2025-11-17", "stats": { "water": 6, "steps": 8500, "activeMinutes": 42 } }
  ```

## Chat y agentes IA

| Método | Ruta                   | Propósito                                                            |
|--------|------------------------|----------------------------------------------------------------------|
| POST   | `/chat`                | Chat motivacional contextualizado con GymBot                         |
| POST   | `/ai/nutrition-plan`   | Generar plan nutricional multiagente (planificador → detallador…)   |
| POST   | `/ai/workout-plan`     | Generar rutina de entrenamiento con pipeline de agentes              |

### POST `/chat`
- **Body**: `{ "message": "Necesito motivación para entrenar" }`
- **Respuesta**: `{ "message": "Respuesta del agente en español..." }`

### POST `/ai/nutrition-plan`
- **Body**
  ```json
  {
    "durationWeeks": 2,
    "mealsPerDay": 3,
    "culinaryStyle": "mediterránea",
    "restrictions": ["sin gluten"],
    "exercisePlanSummary": "Rutina de fuerza 4x semana"
  }
  ```
- **Respuesta**
  ```json
  {
    "plan": {
      "id": "...",
      "title": "Plan Energía Mediterránea",
      "summary": "...",
      "durationDays": 14,
      "mealsPerDay": 3,
      "goals": { ... },
      "context": { ... },
      "createdAt": "...",
      "meals": [
        {
          "id": "...",
          "dayIndex": 0,
          "mealType": "breakfast",
          "title": "Yogur griego con frutos rojos",
          "steps": ["Paso 1", "Paso 2"],
          "shoppingList": ["Yogur", "Frutos rojos"],
          "nutritionBreakdown": { "calories": 320, "ingredients": [ ... ] },
          "imagePrompt": "Close-up hiperrealista del desayuno con yogur griego...",
          "imageMimeType": "image/png",
          "imageBase64": "iVBORw0KGgoAAA..."
        }
      ]
    },
    "pipeline": ["planificador", "detallador", "compras", "nutrición"]
  }
  ```

### POST `/ai/workout-plan`
- **Body**
  ```json
  {
    "durationWeeks": 2,
    "goalFocus": "hipertrofia",
    "availableEquipment": ["mancuernas", "bandas"]
  }
  ```
- **Respuesta**
  ```json
  {
    "routine": {
      "id": "...",
      "title": "Programa Fuerza Pro",
      "description": "...",
      "durationDays": 14,
      "context": { ... },
      "createdAt": "...",
      "exercises": [
        {
          "id": "...",
          "dayIndex": 0,
          "name": "Sentadillas con mancuernas",
          "instructions": "3x12",
          "benefits": ["Activa tren inferior"],
          "implications": ["Evitar flexión excesiva"],
          "caloriesEstimate": 120,
          "equipment": ["mancuernas"],
          "imagePrompt": "Fotografía estilo estudio de atleta realizando sentadilla con mancuernas...",
          "imageMimeType": "image/png",
          "imageBase64": "iVBORw0KGgoAAA..."
        }
      ]
    },
    "pipeline": ["planificador", "detallador"]
  }
  ```

## Chat de soporte IA
- Todas las interacciones de `/chat` y los pipelines IA persisten historial en la base de datos, permitiendo contexto personalizado por usuario.


