import { useState, useEffect, useMemo } from 'react';
import { Flame, Droplets, Activity, Target, TrendingUp, Clock, Footprints } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { api } from '../utils/api';

export function Dashboard() {
  const [stats, setStats] = useState<any>(null);
  const [dailyStats, setDailyStats] = useState<any>(null);
  const [recentWorkouts, setRecentWorkouts] = useState<any[]>([]);
  const [nutritionToday, setNutritionToday] = useState<any>(null);
  const [updatingMetric, setUpdatingMetric] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [profileData, dailyData, workoutsData, nutritionData] = await Promise.all([
        api.getProfile(),
        api.getDailyStats(),
        api.getWorkouts(),
        api.getNutritionToday(),
      ]);

      setStats(profileData.stats);
      setDailyStats(dailyData.stats);
      setNutritionToday(nutritionData);
      // Filter out any null/undefined workouts and get the last 3
      const validWorkouts = (workoutsData.workouts || []).filter((w: any) => w && w.name);
      setRecentWorkouts(validWorkouts.slice(-3).reverse());
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
      // Set default values on error
      setStats({ goals: { calories: 2200, water: 8, steps: 10000, activeMinutes: 60 } });
      setDailyStats({ water: 0, steps: 0, activeMinutes: 0 });
      setRecentWorkouts([]);
    } finally {
      setLoading(false);
    }
  };

  const nutritionTotals = useMemo(() => {
    const meals = Object.values(nutritionToday?.meals ?? {}).flat().filter(Boolean) as any[];
    return meals.reduce(
      (acc, item) => ({
        calories: acc.calories + (item.calories ?? 0),
        protein: acc.protein + (item.protein ?? item.macros?.protein ?? 0),
        carbs: acc.carbs + (item.carbs ?? item.macros?.carbs ?? 0),
        fats: acc.fats + (item.fats ?? item.macros?.fats ?? 0),
      }),
      { calories: 0, protein: 0, carbs: 0, fats: 0 },
    );
  }, [nutritionToday]);

  const handleDailyStatChange = async (
    field: 'water' | 'steps' | 'activeMinutes',
    delta: number,
  ) => {
    setUpdatingMetric(field);
    try {
      const current = dailyStats?.[field] ?? 0;
      const nextValue = Math.max(0, current + delta);
      const updated = await api.updateDailyStats({ [field]: nextValue });
      setDailyStats(updated.stats);
    } catch (error) {
      console.error('Failed to update daily stat:', error);
    } finally {
      setUpdatingMetric(null);
    }
  };

  const navigateToTab = (tab: string) => {
    window.dispatchEvent(new CustomEvent('gymapp:navigate', { detail: tab }));
  };

  if (loading) {
    return (
      <div className="space-y-4 pb-24 animate-pulse">
        <div className="bg-slate-200 rounded-2xl h-32"></div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-slate-200 rounded-xl h-32"></div>
          <div className="bg-slate-200 rounded-xl h-32"></div>
          <div className="bg-slate-200 rounded-xl h-32"></div>
          <div className="bg-slate-200 rounded-xl h-32"></div>
        </div>
      </div>
    );
  }

  const todayStats = {
    calories: {
      consumed: Math.round(nutritionTotals.calories),
      goal: stats?.goals?.calories || 2200,
    },
    water: { consumed: dailyStats?.water || 0, goal: stats?.goals?.water || 8 },
    steps: { count: dailyStats?.steps || 0, goal: stats?.goals?.steps || 10000 },
    activeMinutes: { count: dailyStats?.activeMinutes || 0, goal: stats?.goals?.activeMinutes || 60 },
  };

  const mealSections = [
    { key: 'breakfast', label: 'Desayuno', accent: 'from-amber-100 to-orange-50' },
    { key: 'lunch', label: 'Almuerzo', accent: 'from-emerald-100 to-green-50' },
    { key: 'snack', label: 'Snacks', accent: 'from-blue-100 to-sky-50' },
    { key: 'dinner', label: 'Cena', accent: 'from-purple-100 to-pink-50' },
  ] as const;

  const macroGoals = {
    calories: stats?.goals?.calories || 2200,
    protein: stats?.goals?.protein || 165,
    carbs: stats?.goals?.carbs || 220,
    fats: stats?.goals?.fats || 73,
  };

  return (
    <div className="space-y-4 sm:space-y-6 pb-24">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl sm:rounded-2xl p-4 sm:p-6 text-white">
        <h2 className="mb-1 sm:mb-2 text-xl sm:text-3xl">¡Bienvenido de vuelta!</h2>
        <p className="text-blue-100 text-sm sm:text-base">Estás haciendo un gran progreso esta semana</p>
        <div className="mt-3 sm:mt-4 flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm sm:text-base">
            <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>Sigue así</span>
          </div>
        </div>
      </div>

      {/* Step Counter - Featured */}
      <Card className="overflow-hidden">
        <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-6 sm:p-8 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <Footprints className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <div>
                <h3 className="text-sm opacity-90">Pasos de Hoy</h3>
                <p className="text-xs opacity-75">Meta: {todayStats.steps.goal.toLocaleString()}</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl sm:text-4xl">
                {todayStats.steps.count.toLocaleString()}
              </div>
              <div className="text-xs opacity-75 mt-1">
                {Math.round((todayStats.steps.count / todayStats.steps.goal) * 100)}% completado
              </div>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-white/20 rounded-full h-2.5 overflow-hidden">
            <div 
              className="bg-white h-full rounded-full transition-all duration-500 shadow-lg"
              style={{ width: `${Math.min((todayStats.steps.count / todayStats.steps.goal) * 100, 100)}%` }}
            />
          </div>
          
          {/* Additional Info */}
          <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-white/20">
            <div>
              <p className="text-xs opacity-75">Distancia</p>
              <p className="text-sm sm:text-base">
                {(todayStats.steps.count * 0.000762).toFixed(2)} km
              </p>
            </div>
            <div>
              <p className="text-xs opacity-75">Calorías</p>
              <p className="text-sm sm:text-base">
                {Math.round(todayStats.steps.count * 0.04)} kcal
              </p>
            </div>
            <div>
              <p className="text-xs opacity-75">Restantes</p>
              <p className="text-sm sm:text-base">
                {Math.max(todayStats.steps.goal - todayStats.steps.count, 0).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Today's Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Calories Card */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs sm:text-sm">Calorías</CardTitle>
            <Flame className="h-3 w-3 sm:h-4 sm:w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-baseline gap-1 sm:gap-2">
                <span className="text-slate-900 text-lg sm:text-2xl">{todayStats.calories.consumed}</span>
                <span className="text-xs text-slate-500">/ {todayStats.calories.goal}</span>
              </div>
              <Progress value={(todayStats.calories.consumed / todayStats.calories.goal) * 100} className="h-2" />
            </div>
          </CardContent>
        </Card>

        {/* Water Card */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs sm:text-sm">Agua</CardTitle>
            <Droplets className="h-3 w-3 sm:h-4 sm:w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-baseline gap-1 sm:gap-2">
                <span className="text-slate-900 text-lg sm:text-2xl">{todayStats.water.consumed}</span>
                <span className="text-xs text-slate-500">/ {todayStats.water.goal}</span>
              </div>
              <Progress
                value={Math.min((todayStats.water.consumed / todayStats.water.goal) * 100, 100)}
                className="h-2"
              />
              <button
                onClick={() => handleDailyStatChange('water', 1)}
                disabled={updatingMetric === 'water'}
                className="text-xs text-blue-600 hover:text-blue-700 transition-colors"
              >
                {updatingMetric === 'water' ? 'Actualizando...' : '+1 vaso'}
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Steps Card */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs sm:text-sm">Pasos</CardTitle>
            <Activity className="h-3 w-3 sm:h-4 sm:w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-baseline gap-1 sm:gap-2">
                <span className="text-slate-900 text-lg sm:text-2xl">{todayStats.steps.count.toLocaleString()}</span>
                <span className="text-xs text-slate-500">/ {todayStats.steps.goal.toLocaleString()}</span>
              </div>
              <Progress
                value={Math.min((todayStats.steps.count / todayStats.steps.goal) * 100, 100)}
                className="h-2"
              />
              <button
                onClick={() => handleDailyStatChange('steps', 500)}
                disabled={updatingMetric === 'steps'}
                className="text-xs text-green-600 hover:text-green-700 transition-colors"
              >
                {updatingMetric === 'steps' ? 'Actualizando...' : '+500 pasos'}
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Active Minutes Card */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs sm:text-sm">Activo</CardTitle>
            <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-baseline gap-1 sm:gap-2">
                <span className="text-slate-900 text-lg sm:text-2xl">{todayStats.activeMinutes.count}</span>
                <span className="text-xs text-slate-500">/ {todayStats.activeMinutes.goal} min</span>
              </div>
              <Progress
                value={Math.min((todayStats.activeMinutes.count / todayStats.activeMinutes.goal) * 100, 100)}
                className="h-2"
              />
              <button
                onClick={() => handleDailyStatChange('activeMinutes', 5)}
                disabled={updatingMetric === 'activeMinutes'}
                className="text-xs text-purple-600 hover:text-purple-700 transition-colors"
              >
                {updatingMetric === 'activeMinutes' ? 'Actualizando...' : '+5 min activos'}
              </button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base sm:text-lg">Acciones Rápidas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            <button
              onClick={() => navigateToTab('nutrition')}
              className="flex flex-col items-center gap-2 p-3 sm:p-4 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500 rounded-full flex items-center justify-center">
                <Flame className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <span className="text-xs sm:text-sm text-slate-700 text-center">Registrar Comida</span>
            </button>
            <button
              onClick={() => navigateToTab('workouts')}
              className="flex flex-col items-center gap-2 p-3 sm:p-4 rounded-xl bg-purple-50 hover:bg-purple-100 transition-colors"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-500 rounded-full flex items-center justify-center">
                <Activity className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <span className="text-xs sm:text-sm text-slate-700 text-center">Entrenar</span>
            </button>
            <button 
              onClick={() => handleDailyStatChange('water', 1)}
              disabled={updatingMetric === 'water'}
              className="flex flex-col items-center gap-2 p-3 sm:p-4 rounded-xl bg-green-50 hover:bg-green-100 transition-colors"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-500 rounded-full flex items-center justify-center">
                <Droplets className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <span className="text-xs sm:text-sm text-slate-700 text-center">
                {updatingMetric === 'water' ? 'Actualizando...' : 'Añadir Agua'}
              </span>
            </button>
            <button
              onClick={() => navigateToTab('profile')}
              className="flex flex-col items-center gap-2 p-3 sm:p-4 rounded-xl bg-orange-50 hover:bg-orange-100 transition-colors"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-500 rounded-full flex items-center justify-center">
                <Target className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <span className="text-xs sm:text-sm text-slate-700 text-center">Objetivos</span>
            </button>
          </div>
        </CardContent>
      </Card>

      {nutritionToday && (
        <div className="grid gap-4 lg:grid-cols-2">
          <Card className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white border-0">
            <CardHeader>
              <CardTitle className="text-lg">Resumen Nutricional</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                {(
                  [
                    { label: 'Calorías', key: 'calories', suffix: 'kcal' },
                    { label: 'Proteína', key: 'protein', suffix: 'g' },
                    { label: 'Carbos', key: 'carbs', suffix: 'g' },
                    { label: 'Grasas', key: 'fats', suffix: 'g' },
                  ] as const
                ).map((metric) => (
                  <div key={metric.key} className="space-y-1">
                    <p className="text-white/80 text-xs">{metric.label}</p>
                    <div className="flex items-end justify-between">
                      <span className="text-2xl font-semibold">
                        {Math.round(
                          (nutritionTotals as any)[metric.key] ?? 0,
                        )}
                      </span>
                      <span className="text-white/70 text-xs">
                        / {macroGoals[metric.key as keyof typeof macroGoals]} {metric.suffix}
                      </span>
                    </div>
                    <Progress
                      value={Math.min(
                        (((nutritionTotals as any)[metric.key] ?? 0) /
                          macroGoals[metric.key as keyof typeof macroGoals]) *
                          100,
                        100,
                      )}
                      className="h-2 bg-white/30"
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base sm:text-lg">Comidas registradas hoy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {mealSections.map((section) => {
                const items = (nutritionToday?.meals?.[section.key] ?? []) as any[];
                const sectionCalories = items.reduce(
                  (sum, item) => sum + (item.calories ?? 0),
                  0,
                );

                return (
                  <div
                    key={section.key}
                    className={`rounded-2xl p-4 bg-gradient-to-br ${section.accent} border border-white/40`}
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-slate-900 font-semibold">{section.label}</p>
                      <span className="text-xs text-slate-600">{sectionCalories} kcal</span>
                    </div>

                    {items.length > 0 ? (
                      <div className="space-y-2 mt-3">
                        {items.map((item, idx) => (
                          <div key={`${section.key}-${idx}`} className="flex items-start justify-between">
                            <div>
                              <p className="text-sm text-slate-900 font-medium">{item.name}</p>
                              {item.notes && (
                                <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{item.notes}</p>
                              )}
                            </div>
                            <div className="text-right text-xs text-slate-600">
                              <p className="font-semibold text-slate-900">{item.calories ?? 0} kcal</p>
                              <p>
                                {(item.protein ?? item.macros?.protein ?? 0) || 0}g P ·{' '}
                                {(item.carbs ?? item.macros?.carbs ?? 0) || 0}g C ·{' '}
                                {(item.fats ?? item.macros?.fats ?? 0) || 0}g G
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-500 mt-2">Sin registros todavía</p>
                    )}
                  </div>
                );
              })}

              <button
                onClick={() => navigateToTab('nutrition')}
                className="w-full mt-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
              >
                Gestionar desde Nutrición →
              </button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Recent Workouts */}
      {recentWorkouts.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base sm:text-lg">Entrenamientos Recientes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 sm:space-y-4">
              {recentWorkouts.map((workout, index) => (
                <div key={workout.id || index} className="flex items-center justify-between p-3 sm:p-4 bg-slate-50 rounded-xl">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                      <Activity className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-slate-900 text-sm sm:text-base">{workout.name || 'Entrenamiento'}</div>
                      <div className="text-xs sm:text-sm text-slate-500">
                        {workout.createdAt ? new Date(workout.createdAt).toLocaleDateString() : 'Hoy'}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-slate-900 text-sm sm:text-base">{workout.duration || 0} min</div>
                    <div className="text-xs sm:text-sm text-slate-500">{workout.calories || 0} kcal</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}