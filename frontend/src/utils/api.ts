const BASE_URL =
  import.meta.env.VITE_API_URL?.replace(/\/$/, '') ?? 'http://localhost:4000';

type UpdateStatsInput = {
  name?: string;
  weight?: number;
  weightUnit?: 'kg' | 'lb';
  height?: number;
  age?: number;
  gender?: string;
  goal?: string;
  activityLevel?: string;
  mealsPerDay?: number;
  equipment?: string[];
  goals?: Record<string, any>;
  exercisePreferences?: Record<string, any>;
};

type MealItemInput = {
  name: string;
  calories?: number;
  protein?: number;
  carbs?: number;
  fats?: number;
  notes?: string;
  macros?: Record<string, number>;
};

type NutritionPlanRequest = {
  durationWeeks: number;
  mealsPerDay: number;
  culinaryStyle?: string;
  restrictions?: string[];
  exercisePlanSummary?: string;
};

type WorkoutPlanRequest = {
  durationWeeks: number;
  goalFocus: string;
  availableEquipment?: string[];
};

export async function apiRequest(endpoint: string, options: RequestInit = {}) {
  const token = localStorage.getItem('access_token');

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (!response.ok) {
    let message = 'Request failed';
    try {
      const error = await response.json();
      message = error.error || error.message || message;
    } catch (err) {
      console.error('Failed to parse error response', err);
    }

    if (response.status === 401) {
      localStorage.removeItem('access_token');
    }

    throw new Error(message);
  }

  const text = await response.text();
  if (!text) {
    return null;
  }
  try {
    return JSON.parse(text);
  } catch (error) {
    console.error('Failed to parse response', error);
    throw new Error('Respuesta inesperada del servidor');
  }
}

function mapStatsPayload(stats: UpdateStatsInput) {
  const payload: Record<string, any> = {};

  if (typeof stats.name === 'string') {
    payload.name = stats.name;
  }

  if (typeof stats.weight === 'number') {
    const weightInKg =
      stats.weightUnit === 'lb'
        ? stats.weight * 0.45359237
        : stats.weight;
    payload.weightKg = Number(weightInKg.toFixed(2));
  }

  if (typeof stats.height === 'number') {
    payload.heightCm = stats.height;
  }

  if (typeof stats.age === 'number') {
    payload.age = stats.age;
  }

  if (typeof stats.gender === 'string' && stats.gender.length > 0) {
    payload.gender = stats.gender;
  }

  if (typeof stats.goal === 'string' && stats.goal.length > 0) {
    payload.goal = stats.goal;
  }

  if (typeof stats.activityLevel === 'string' && stats.activityLevel.length > 0) {
    payload.activityLevel = stats.activityLevel;
  }

  if (typeof stats.mealsPerDay === 'number') {
    payload.mealsPerDay = stats.mealsPerDay;
  }

  if (Array.isArray(stats.equipment)) {
    payload.equipment = stats.equipment;
  }

  if (stats.goals) {
    payload.nutritionGoals = stats.goals;
  }

  if (stats.exercisePreferences) {
    payload.exercisePreferences = stats.exercisePreferences;
  }

  return payload;
}

export const api = {
  signup: async (email: string, password: string, name: string) => {
    const result = await apiRequest('/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password, name }),
    });
    if (result?.access_token) {
      localStorage.setItem('access_token', result.access_token);
    }
    return result;
  },

  login: async (email: string, password: string) => {
    const result = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (result?.access_token) {
      localStorage.setItem('access_token', result.access_token);
    }
    return result;
  },

  getProfile: () => apiRequest('/profile'),

  updateStats: (stats: UpdateStatsInput) =>
    apiRequest('/stats', {
      method: 'PUT',
      body: JSON.stringify(mapStatsPayload(stats)),
    }),

  getNutritionToday: () => apiRequest('/nutrition/today'),

  addMeal: (mealType: string, item: MealItemInput) =>
    apiRequest('/nutrition/meal', {
      method: 'POST',
      body: JSON.stringify({ mealType, item }),
    }),

  getWorkouts: () => apiRequest('/workouts'),

  logWorkout: (workout: any) =>
    apiRequest('/workouts', {
      method: 'POST',
      body: JSON.stringify(workout),
    }),

  getProgress: () => apiRequest('/progress'),

  logProgress: (data: any) =>
    apiRequest('/progress', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getDailyStats: () => apiRequest('/daily-stats'),

  updateDailyStats: (stats: any) =>
    apiRequest('/daily-stats', {
      method: 'PUT',
      body: JSON.stringify(stats),
    }),

  chatWithAI: (message: string) =>
    apiRequest('/chat', {
      method: 'POST',
      body: JSON.stringify({ message }),
    }),

  generateNutritionPlan: (payload: NutritionPlanRequest) =>
    apiRequest('/ai/nutrition-plan', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  generateWorkoutPlan: (payload: WorkoutPlanRequest) =>
    apiRequest('/ai/workout-plan', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};