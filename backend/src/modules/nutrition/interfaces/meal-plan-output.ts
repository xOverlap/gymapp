export interface GeneratedMealPlanPayload {
  title: string;
  summary?: string;
  durationDays: number;
  mealsPerDay: number;
  goals?: Record<string, any>;
  context?: Record<string, any>;
  meals: GeneratedMealEntry[];
}

export interface GeneratedMealEntry {
  dayIndex: number;
  mealType: string;
  title: string;
  description?: string;
  steps?: string[];
  shoppingList?: string[];
  nutritionBreakdown?: Record<string, any>;
}

