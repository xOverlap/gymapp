import { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Target, Award, Calendar as CalendarIcon, Dumbbell, Clock, Flame, CheckCircle2, Loader2 } from 'lucide-react';
import { api } from '../utils/api';
import { Badge } from './ui/badge';
import { Calendar } from './ui/calendar';
import { Button } from './ui/button';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';

export function Progress() {
  const [progressData, setProgressData] = useState<any[]>([]);
  const [workoutData, setWorkoutData] = useState<any[]>([]);
  const [recentActivities, setRecentActivities] = useState<any[]>([]);
  const [workoutHistory, setWorkoutHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('charts');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [workoutDates, setWorkoutDates] = useState<Date[]>([]);
  const [profileStats, setProfileStats] = useState<any>(null);
  const [logDialogOpen, setLogDialogOpen] = useState(false);
  const [loggingProgress, setLoggingProgress] = useState(false);
  const [logForm, setLogForm] = useState({
    date: new Date().toISOString().split('T')[0],
    weight: '',
    bodyFat: '',
    muscleMass: '',
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [progress, workouts, profile] = await Promise.all([
        api.getProgress(),
        api.getWorkouts(),
        api.getProfile(),
      ]);

      setProgressData(progress.progress || []);
      setProfileStats(profile.stats || {});
      
      // Calculate workout data for the last 7 days
      const last7Days = Array.from({ length: 7 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - (6 - i));
        return date.toISOString().split('T')[0];
      });

      const workoutsByDay = last7Days.map(date => {
        const dayWorkouts = (workouts.workouts || []).filter((w: any) => 
          w && w.createdAt && w.createdAt.startsWith(date)
        );
        const totalMinutes = dayWorkouts.reduce((sum: number, w: any) => sum + (w.duration || 0), 0);
        const totalCalories = dayWorkouts.reduce((sum: number, w: any) => sum + (w.calories || 0), 0);
        
        return {
          day: new Date(date).toLocaleDateString('es', { weekday: 'short' }),
          minutes: totalMinutes,
          calories: totalCalories,
        };
      });

      setWorkoutData(workoutsByDay);

      const history = (workouts.workouts || []).map((w: any) => ({
        id: w.id,
        createdAt: w.createdAt,
        duration: w.duration || 0,
        calories: w.calories || 0,
        name: w.name || 'Entrenamiento',
      }));
      setWorkoutHistory(history);
      setRecentActivities(history.slice(0, 3));
      setWorkoutDates(history.map((entry) => new Date(entry.createdAt)));
    } catch (error) {
      console.error('Failed to load progress data:', error);
      // Set default empty data on error
      setProgressData([]);
      setWorkoutData([
        { day: 'Lun', minutes: 0 },
        { day: 'Mar', minutes: 0 },
        { day: 'Mié', minutes: 0 },
        { day: 'Jue', minutes: 0 },
        { day: 'Vie', minutes: 0 },
        { day: 'Sáb', minutes: 0 },
        { day: 'Dom', minutes: 0 },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleLogProgress = async () => {
    setLoggingProgress(true);
    try {
      await api.logProgress({
        date: logForm.date,
        weight: logForm.weight ? Number(logForm.weight) : undefined,
        bodyFat: logForm.bodyFat ? Number(logForm.bodyFat) : undefined,
        muscleMass: logForm.muscleMass ? Number(logForm.muscleMass) : undefined,
      });
      await loadData();
      setLogForm({
        date: new Date().toISOString().split('T')[0],
        weight: '',
        bodyFat: '',
        muscleMass: '',
      });
      setLogDialogOpen(false);
    } catch (error) {
      console.error('Failed to log progress:', error);
      alert('No se pudo registrar el progreso');
    } finally {
      setLoggingProgress(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4 pb-24 animate-pulse">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-200 rounded-xl h-24"></div>
          <div className="bg-slate-200 rounded-xl h-24"></div>
          <div className="bg-slate-200 rounded-xl h-24"></div>
          <div className="bg-slate-200 rounded-xl h-24"></div>
        </div>
      </div>
    );
  }

  const weightData = progressData.map(p => ({
    date: new Date(p.date).toLocaleDateString('es', { day: '2-digit', month: '2-digit' }),
    weight: p.weight,
  }));

  const caloriesData = useMemo(() => {
    const baseCalories = profileStats?.goals?.calories || 2200;
    return workoutData.map((entry) => ({
      day: entry.day,
      consumed: baseCalories,
      burned: entry.calories || 0,
    }));
  }, [profileStats, workoutData]);

  const achievements = [
    { title: 'Racha activa', description: 'Sigue entrenando', icon: Target, color: 'from-blue-500 to-blue-600' },
    { title: 'Progreso', description: 'Meta en camino', icon: Award, color: 'from-purple-500 to-purple-600' },
    { title: 'Entrenamientos', description: 'Completados', icon: CalendarIcon, color: 'from-green-500 to-green-600' },
  ];

  const latestProgress = progressData[progressData.length - 1];
  const firstProgress = progressData[0];
  
  const stats = [
    { 
      label: 'Peso Actual', 
      value: latestProgress ? `${latestProgress.weight} kg` : '-', 
      change: latestProgress && firstProgress ? `${(latestProgress.weight - firstProgress.weight).toFixed(1)} kg` : '-', 
      trend: 'down' 
    },
    { label: 'IMC', value: '23.8', change: '-', trend: 'down' },
    { 
      label: 'Grasa Corporal', 
      value: latestProgress ? `${latestProgress.bodyFat}%` : '-', 
      change: '-', 
      trend: 'down' 
    },
    { 
      label: 'Masa Muscular', 
      value: latestProgress ? `${latestProgress.muscleMass} kg` : '-', 
      change: '-', 
      trend: 'up' 
    },
  ];

  const monthlySummary = useMemo(() => {
    const totalSessions = workoutHistory.length;
    const totalMinutes = workoutHistory.reduce((sum, item) => sum + (item.duration || 0), 0);
    const totalCalories = workoutHistory.reduce((sum, item) => sum + (item.calories || 0), 0);
    return {
      sessions: totalSessions,
      minutes: totalMinutes,
      calories: totalCalories,
      streak: Math.min(totalSessions, 7),
    };
  }, [workoutHistory]);

  return (
    <div className="space-y-4 sm:space-y-6 pb-24">
      {/* Header */}
      <div>
        <h2 className="text-slate-900 text-xl sm:text-3xl">Progreso</h2>
        <p className="text-slate-600 text-sm sm:text-base">Seguimiento de tus resultados</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="pt-4 sm:pt-6">
              <div className="space-y-2">
                <p className="text-xs sm:text-sm text-slate-600">{stat.label}</p>
                <p className="text-slate-900 text-base sm:text-2xl">{stat.value}</p>
                {stat.change !== '-' && (
                  <div className={`flex items-center gap-1 text-xs sm:text-sm ${
                    stat.trend === 'down' ? 'text-green-600' : 'text-blue-600'
                  }`}>
                    {stat.trend === 'down' ? (
                      <TrendingDown className="w-3 h-3 sm:w-4 sm:h-4" />
                    ) : (
                      <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4" />
                    )}
                    <span>{stat.change}</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Achievements */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base sm:text-lg">Logros Recientes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <div
                  key={index}
                  className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-slate-50 rounded-xl"
                >
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br ${achievement.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-slate-900 text-sm sm:text-base">{achievement.title}</div>
                    <div className="text-xs sm:text-sm text-slate-500">{achievement.description}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activities */}
      <Card>
        <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="text-base sm:text-lg">Actividades Recientes</CardTitle>
          <Button variant="outline" size="sm" onClick={() => setLogDialogOpen(true)}>
            Registrar progreso
          </Button>
        </CardHeader>
        <CardContent className="space-y-3">
          {recentActivities.length === 0 && (
            <p className="text-sm text-slate-500">Registra tus entrenamientos para verlos aquí.</p>
          )}
          {recentActivities.map((activity) => {
            const activityDate = new Date(activity.createdAt);
            return (
              <div
                key={activity.id}
                className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-4 flex items-center gap-4 text-white"
              >
                <div className="flex flex-col items-center min-w-[60px]">
                  <span className="text-xs opacity-90">
                    {activityDate.toLocaleDateString('es', { weekday: 'short' })}
                  </span>
                  <span className="text-2xl">{activityDate.getDate()}</span>
                </div>
                <div className="w-px h-12 bg-white/30" />
                <div className="flex-1">
                  <p className="text-xs opacity-90">{activity.name}</p>
                  <p className="text-xl font-semibold">
                    {activity.duration} min · {activity.calories} kcal
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs opacity-80">Fecha</p>
                  <p className="text-sm">{activityDate.toLocaleDateString()}</p>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Workout Calendar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base sm:text-lg flex items-center gap-2">
              <CalendarIcon className="w-5 h-5 text-blue-500" />
              Calendario de Entrenamientos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 rounded-2xl p-4 sm:p-6">
              <div className="flex justify-center w-full">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-xl border-0 bg-white shadow-lg scale-90 sm:scale-100 p-3"
                  modifiers={{
                    workout: workoutDates,
                  }}
                  modifiersClassNames={{
                    workout: 'bg-gradient-to-br from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 font-semibold',
                  }}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base sm:text-lg">Resumen Mensual</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Total Workouts */}
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                    <Dumbbell className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-600">Total Entrenamientos</p>
                    <p className="text-slate-900 text-lg">{monthlySummary.sessions} sesiones</p>
                  </div>
                </div>
                <CheckCircle2 className="w-6 h-6 text-green-500" />
              </div>

              {/* Total Minutes */}
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-600">Tiempo Total</p>
                    <p className="text-slate-900 text-lg">
                      {Math.floor(monthlySummary.minutes / 60)}h {monthlySummary.minutes % 60}m
                    </p>
                  </div>
                </div>
              </div>

              {/* Total Calories */}
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center">
                    <Flame className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-600">Calorías Quemadas</p>
                    <p className="text-slate-900 text-lg">{monthlySummary.calories} kcal</p>
                  </div>
                </div>
              </div>

              {/* Current Streak */}
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-600">Racha Actual</p>
                    <p className="text-slate-900 text-lg">{monthlySummary.streak} días 🔥</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <Tabs defaultValue="weight" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="weight" className="text-xs sm:text-sm">Peso</TabsTrigger>
          <TabsTrigger value="workouts" className="text-xs sm:text-sm">Ejercicios</TabsTrigger>
          <TabsTrigger value="calories" className="text-xs sm:text-sm">Calorías</TabsTrigger>
        </TabsList>

        <TabsContent value="weight">
          <Card>
            <CardHeader>
              <CardTitle className="text-base sm:text-lg">Evolución del Peso</CardTitle>
            </CardHeader>
            <CardContent>
              {weightData.length > 0 ? (
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={weightData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="date" stroke="#64748b" style={{ fontSize: '12px' }} />
                    <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'white',
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px',
                        fontSize: '12px',
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="weight"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      dot={{ fill: '#3b82f6', r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-64 flex items-center justify-center text-slate-500">
                  <p className="text-sm">No hay datos de peso registrados</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="workouts">
          <Card>
            <CardHeader>
              <CardTitle className="text-base sm:text-lg">Minutos de Entrenamiento</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={workoutData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="day" stroke="#64748b" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="minutes" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="calories">
          <Card>
            <CardHeader>
              <CardTitle className="text-base sm:text-lg">Balance Calórico</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={caloriesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="day" stroke="#64748b" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="consumed" fill="#10b981" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="burned" fill="#f59e0b" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <div className="flex items-center justify-center gap-4 sm:gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-xs sm:text-sm text-slate-600">Consumidas</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <span className="text-xs sm:text-sm text-slate-600">Quemadas</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={logDialogOpen} onOpenChange={setLogDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Registrar progreso corporal</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label>Fecha</Label>
              <Input
                type="date"
                value={logForm.date}
                onChange={(e) => setLogForm({ ...logForm, date: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Peso (kg)</Label>
              <Input
                type="number"
                value={logForm.weight}
                onChange={(e) => setLogForm({ ...logForm, weight: e.target.value })}
                placeholder="72.5"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Grasa corporal (%)</Label>
                <Input
                  type="number"
                  value={logForm.bodyFat}
                  onChange={(e) => setLogForm({ ...logForm, bodyFat: e.target.value })}
                  placeholder="18.5"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Masa muscular (kg)</Label>
                <Input
                  type="number"
                  value={logForm.muscleMass}
                  onChange={(e) => setLogForm({ ...logForm, muscleMass: e.target.value })}
                  placeholder="32.0"
                />
              </div>
            </div>
          </div>
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setLogDialogOpen(false)} disabled={loggingProgress}>
              Cancelar
            </Button>
            <Button onClick={handleLogProgress} disabled={loggingProgress}>
              {loggingProgress ? (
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