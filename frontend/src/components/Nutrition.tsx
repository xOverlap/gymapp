import { useEffect, useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { ChefHat, Flame, Loader2, Plus, Sparkles } from 'lucide-react';
import { api } from '../utils/api';
import { ImageWithFallback } from './figma/ImageWithFallback';

type MealCategory = 'breakfast' | 'lunch' | 'snack' | 'dinner';

type MealItem = {
  name: string;
  calories?: number;
  protein?: number;
  carbs?: number;
  fats?: number;
  notes?: string;
  macros?: Record<string, number>;
};

type AiPlanMeal = {
  id?: string;
  dayIndex: number;
  mealType: string;
  title: string;
  description?: string;
};

const EMPTY_MEALS: Record<MealCategory, MealItem[]> = {
  breakfast: [],
  lunch: [],
  snack: [],
  dinner: [],
};

export function Nutrition() {
  const [meals, setMeals] = useState<Record<MealCategory, MealItem[]>>(EMPTY_MEALS);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<MealCategory>('breakfast');
  const [isMealDialogOpen, setIsMealDialogOpen] = useState(false);
  const [savingMeal, setSavingMeal] = useState(false);
  const [mealForm, setMealForm] = useState({
    mealType: 'breakfast' as MealCategory,
    name: '',
    calories: '',
    protein: '',
    carbs: '',
    fats: '',
    notes: '',
  });
  const [aiForm, setAiForm] = useState({
    durationWeeks: '2',
    mealsPerDay: '3',
    culinaryStyle: 'mediterránea',
    restrictions: '',
    exercisePlanSummary: '',
  });
  const [aiPlanResult, setAiPlanResult] = useState<any>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [profileData, todayMeals] = await Promise.all([api.getProfile(), api.getNutritionToday()]);
      setStats(profileData.stats || {});
      setMeals({
        breakfast: todayMeals?.meals?.breakfast ?? [],
        lunch: todayMeals?.meals?.lunch ?? [],
        snack: todayMeals?.meals?.snack ?? [],
        dinner: todayMeals?.meals?.dinner ?? [],
      });
    } catch (error) {
      console.error('Failed to load nutrition data:', error);
    } finally {
      setLoading(false);
    }
  };

  const totals = useMemo(() => {
    const allItems = Object.values(meals).flat();
    return allItems.reduce(
      (acc, item) => ({
        calories: acc.calories + (item.calories ?? 0),
        protein: acc.protein + (item.protein ?? item.macros?.protein ?? 0),
        carbs: acc.carbs + (item.carbs ?? item.macros?.carbs ?? 0),
        fats: acc.fats + (item.fats ?? item.macros?.fats ?? 0),
      }),
      { calories: 0, protein: 0, carbs: 0, fats: 0 },
    );
  }, [meals]);

  const macroGoals = {
    calories: stats?.goals?.calories || 2200,
    protein: stats?.goals?.protein || 165,
    carbs: stats?.goals?.carbs || 220,
    fats: stats?.goals?.fats || 73,
  };

  const selectedMeals = meals[activeCategory] ?? [];
  const highlightMeal = selectedMeals[0];

  const handleAddMeal = async () => {
    if (!mealForm.name.trim()) return;

    setSavingMeal(true);
    try {
      const payload = {
        name: mealForm.name.trim(),
        calories: mealForm.calories ? Number(mealForm.calories) : undefined,
        protein: mealForm.protein ? Number(mealForm.protein) : undefined,
        carbs: mealForm.carbs ? Number(mealForm.carbs) : undefined,
        fats: mealForm.fats ? Number(mealForm.fats) : undefined,
        notes: mealForm.notes?.trim() || undefined,
      };

      const updated = await api.addMeal(mealForm.mealType, payload);
      setMeals({
        breakfast: updated.meals?.breakfast ?? [],
        lunch: updated.meals?.lunch ?? [],
        snack: updated.meals?.snack ?? [],
        dinner: updated.meals?.dinner ?? [],
      });
      setActiveCategory(mealForm.mealType);
      setMealForm({
        mealType: mealForm.mealType,
        name: '',
        calories: '',
        protein: '',
        carbs: '',
        fats: '',
        notes: '',
      });
      setIsMealDialogOpen(false);
    } catch (error) {
      console.error('Failed to add meal:', error);
      alert('Hubo un error al registrar la comida');
    } finally {
      setSavingMeal(false);
    }
  };

  const handleGeneratePlan = async () => {
    setAiLoading(true);
    setAiError('');
    try {
      const restrictions = aiForm.restrictions
        .split(',')
        .map((value) => value.trim())
        .filter(Boolean);

      const response = await api.generateNutritionPlan({
        durationWeeks: Number(aiForm.durationWeeks) || 1,
        mealsPerDay: Number(aiForm.mealsPerDay) || 3,
        culinaryStyle: aiForm.culinaryStyle || undefined,
        restrictions: restrictions.length ? restrictions : undefined,
        exercisePlanSummary: aiForm.exercisePlanSummary || undefined,
      });

      setAiPlanResult(response);
    } catch (error: any) {
      console.error('AI nutrition error', error);
      setAiError(error?.message || 'No se pudo generar el plan');
    } finally {
      setAiLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="bg-slate-200 rounded-xl h-48"></div>
        <div className="bg-slate-200 rounded-xl h-32"></div>
      </div>
    );
  }

  return (
    <div className="space-y-5 sm:space-y-6 pb-24">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-slate-900 text-xl sm:text-3xl">Nutrición</h2>
          <p className="text-slate-600 text-sm">Registra tus comidas y mantén tus macros bajo control</p>
        </div>
        <Button onClick={() => setIsMealDialogOpen(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Registrar comida
        </Button>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <Card className="bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 border-0 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Flame className="w-5 h-5" />
              Resumen del día
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            {(
              [
                { key: 'calories', label: 'Calorías', suffix: 'kcal' },
                { key: 'protein', label: 'Proteína', suffix: 'g' },
                { key: 'carbs', label: 'Carbos', suffix: 'g' },
                { key: 'fats', label: 'Grasas', suffix: 'g' },
              ] as const
            ).map((metric) => (
              <div key={metric.key} className="space-y-2 text-sm">
                <p className="text-white/70">{metric.label}</p>
                <div className="flex items-end justify-between">
                  <span className="text-2xl font-semibold">
                    {Math.round(totals[metric.key as keyof typeof totals])}
                  </span>
                  <span className="text-white/70 text-xs">
                    / {macroGoals[metric.key as keyof typeof macroGoals]} {metric.suffix}
                  </span>
                </div>
                <Progress
                  value={Math.min(
                    (totals[metric.key as keyof typeof totals] /
                      macroGoals[metric.key as keyof typeof macroGoals]) *
                      100,
                    100,
                  )}
                  className="h-2 bg-white/30"
                />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Sparkles className="w-4 h-4 text-purple-500" />
              Plan inteligente
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Semanas</Label>
                <Input
                  type="number"
                  min={1}
                  max={12}
                  value={aiForm.durationWeeks}
                  onChange={(e) => setAiForm({ ...aiForm, durationWeeks: e.target.value })}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Comidas/día</Label>
                <Input
                  type="number"
                  min={1}
                  max={6}
                  value={aiForm.mealsPerDay}
                  onChange={(e) => setAiForm({ ...aiForm, mealsPerDay: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>Estilo culinario</Label>
              <Input
                value={aiForm.culinaryStyle}
                onChange={(e) => setAiForm({ ...aiForm, culinaryStyle: e.target.value })}
                placeholder="Mediterránea, vegetariana..."
              />
            </div>

            <div className="space-y-1.5">
              <Label>Restricciones (separadas por coma)</Label>
              <Input
                value={aiForm.restrictions}
                onChange={(e) => setAiForm({ ...aiForm, restrictions: e.target.value })}
                placeholder="sin gluten, sin lácteos"
              />
            </div>

            <div className="space-y-1.5">
              <Label>Resumen de entrenamiento</Label>
              <Textarea
                rows={3}
                value={aiForm.exercisePlanSummary}
                onChange={(e) => setAiForm({ ...aiForm, exercisePlanSummary: e.target.value })}
                placeholder="Ejemplo: rutina de fuerza 4x semana..."
              />
            </div>

            {aiError && <p className="text-sm text-red-600">{aiError}</p>}

            <Button onClick={handleGeneratePlan} disabled={aiLoading} className="w-full gap-2">
              {aiLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Generando...
                </>
              ) : (
                <>
                  <ChefHat className="w-4 h-4" />
                  Generar con IA
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card className="overflow-hidden">
        <div className="relative h-56 sm:h-64 bg-gradient-to-r from-rose-100 via-orange-100 to-amber-100">
          <ImageWithFallback
            src={`https://source.unsplash.com/800x400?${highlightMeal?.name || activeCategory}`}
            alt={highlightMeal?.name || 'Comida destacada'}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-4 sm:p-6 flex flex-col justify-end">
            <p className="text-white/80 text-xs uppercase tracking-wide">{activeCategory.toUpperCase()}</p>
            <h3 className="text-white text-2xl font-semibold mt-1">
              {highlightMeal?.name || 'Aún no has registrado comidas'}
            </h3>
            {highlightMeal && (
              <p className="text-white/80 text-sm mt-1 line-clamp-2">
                {highlightMeal.notes || 'Agrega notas para recordar tus detalles favoritos'}
              </p>
            )}
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="text-base sm:text-lg">Comidas de hoy</CardTitle>
          <div className="flex gap-2 overflow-x-auto">
            {(
              [
                { id: 'breakfast', label: 'Desayuno' },
                { id: 'lunch', label: 'Almuerzo' },
                { id: 'snack', label: 'Snacks' },
                { id: 'dinner', label: 'Cena' },
              ] as { id: MealCategory; label: string }[]
            ).map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm transition-colors ${
                  activeCategory === category.id
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md'
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-blue-300'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {selectedMeals.length === 0 && (
            <div className="p-6 text-center bg-slate-50 rounded-xl">
              <p className="text-slate-900 font-medium">Sin registros todavía</p>
              <p className="text-slate-500 text-sm mt-1">Comienza añadiendo tu primera comida</p>
            </div>
          )}

          {selectedMeals.map((item, index) => (
            <div key={`${item.name}-${index}`} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
              <div>
                <p className="text-slate-900 font-medium">{item.name}</p>
                {item.notes && <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{item.notes}</p>}
              </div>
              <div className="text-right">
                <p className="text-slate-900 font-semibold">{item.calories ?? 0} kcal</p>
                <p className="text-xs text-slate-500">
                  {(item.protein ?? item.macros?.protein ?? 0) || 0}g P ·{' '}
                  {(item.carbs ?? item.macros?.carbs ?? 0) || 0}g C ·{' '}
                  {(item.fats ?? item.macros?.fats ?? 0) || 0}g G
                </p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {aiPlanResult?.plan && (
        <Card className="border border-purple-100 bg-purple-50/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg text-purple-800">
              <ChefHat className="w-5 h-5" />
              {aiPlanResult.plan.title}
            </CardTitle>
            <p className="text-sm text-purple-700">{aiPlanResult.plan.summary}</p>
            {aiPlanResult.pipeline && (
              <p className="text-xs text-purple-600 mt-1">
                Pipeline: {aiPlanResult.pipeline.join(' → ')}
              </p>
            )}
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="p-3 bg-white rounded-lg">
                <p className="text-slate-500 text-xs">Duración</p>
                <p className="text-slate-900 font-semibold">{aiPlanResult.plan.durationDays} días</p>
              </div>
              <div className="p-3 bg-white rounded-lg">
                <p className="text-slate-500 text-xs">Comidas por día</p>
                <p className="text-slate-900 font-semibold">{aiPlanResult.plan.mealsPerDay}</p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-semibold text-purple-800">Ideas destacadas</p>
              {(aiPlanResult.plan.meals as AiPlanMeal[] | undefined ?? []).slice(0, 4).map((meal) => {
                const imgSrc = `https://source.unsplash.com/160x160/?${encodeURIComponent(
                  meal.title || meal.mealType,
                )}`;
                return (
                  <div
                    key={meal.id ?? `${meal.dayIndex}-${meal.mealType}-${meal.title}`}
                    className="p-3 bg-white rounded-lg flex items-center gap-3"
                  >
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-purple-100 flex-shrink-0">
                      <ImageWithFallback
                        src={imgSrc}
                        alt={meal.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-slate-900 font-medium">{meal.title}</p>
                      <p className="text-xs text-slate-500 capitalize">
                        Día {meal.dayIndex + 1} · {meal.mealType}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      <Dialog open={isMealDialogOpen} onOpenChange={setIsMealDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Registrar comida</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label>Tipo de comida</Label>
              <select
                value={mealForm.mealType}
                onChange={(e) => setMealForm({ ...mealForm, mealType: e.target.value as MealCategory })}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="breakfast">Desayuno</option>
                <option value="lunch">Almuerzo</option>
                <option value="snack">Snack</option>
                <option value="dinner">Cena</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <Label>Nombre</Label>
              <Input
                value={mealForm.name}
                onChange={(e) => setMealForm({ ...mealForm, name: e.target.value })}
                placeholder="Smoothie proteico"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1.5">
                <Label>Calorías</Label>
                <Input
                  type="number"
                  min={0}
                  value={mealForm.calories}
                  onChange={(e) => setMealForm({ ...mealForm, calories: e.target.value })}
                  placeholder="250"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Proteína (g)</Label>
                <Input
                  type="number"
                  min={0}
                  value={mealForm.protein}
                  onChange={(e) => setMealForm({ ...mealForm, protein: e.target.value })}
                  placeholder="20"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1.5">
                <Label>Carbos (g)</Label>
                <Input
                  type="number"
                  min={0}
                  value={mealForm.carbs}
                  onChange={(e) => setMealForm({ ...mealForm, carbs: e.target.value })}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Grasas (g)</Label>
                <Input
                  type="number"
                  min={0}
                  value={mealForm.fats}
                  onChange={(e) => setMealForm({ ...mealForm, fats: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>Notas</Label>
              <Textarea
                rows={3}
                value={mealForm.notes}
                onChange={(e) => setMealForm({ ...mealForm, notes: e.target.value })}
                placeholder="Ingredientes o indicaciones para recordar"
              />
            </div>
          </div>
          <DialogFooter className="mt-4">
            <Button
              variant="outline"
              onClick={() => setIsMealDialogOpen(false)}
              disabled={savingMeal}
            >
              Cancelar
            </Button>
            <Button onClick={handleAddMeal} disabled={savingMeal || !mealForm.name.trim()}>
              {savingMeal ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Guardando...
                </>
              ) : (
                'Guardar'
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
