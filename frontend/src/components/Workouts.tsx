import { useEffect, useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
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
import {
  Activity,
  Clock,
  Dumbbell,
  Flame,
  Loader2,
  Play,
  Plus,
  Sparkles,
  Target,
} from 'lucide-react';
import { api } from '../utils/api';
import { ImageWithFallback } from './figma/ImageWithFallback';

const workoutTemplates = [
  {
    id: 1,
    name: 'Upper Body Strength',
    category: 'video',
    duration: 60,
    calories: 320,
    difficulty: 'Intermedio',
    exercises: 8,
    description: 'Trabaja espalda, pecho y brazos con superseries dinámicas.',
    type: 'video',
    image: 'strength gym workout',
  },
  {
    id: 2,
    name: 'Boost Energy and Vitality',
    category: 'articulo',
    duration: 0,
    calories: 0,
    difficulty: 'Todos',
    exercises: 0,
    description: 'Ideas para integrar movimiento ligero cada día.',
    type: 'article',
    image: 'outdoor running sunrise',
  },
  {
    id: 3,
    name: 'Pull Out Workout',
    category: 'video',
    duration: 30,
    calories: 210,
    difficulty: 'Avanzado',
    exercises: 10,
    description: 'Sesión enfocada en jalones y estabilidad del core.',
    type: 'video',
    image: 'pull up workout',
  },
  {
    id: 4,
    name: 'Lower Body Blast',
    category: 'articulo',
    duration: 0,
    calories: 0,
    difficulty: 'Intermedio',
    exercises: 0,
    description: 'Secuencia de sentadillas y desplantes para piernas fuertes.',
    type: 'article',
    image: 'leg day squats',
  },
  {
    id: 5,
    name: 'Cardio HIIT Intenso',
    category: 'video',
    duration: 30,
    calories: 380,
    difficulty: 'Avanzado',
    exercises: 6,
    description: 'Intervalos explosivos para elevar tu frecuencia cardiaca.',
    type: 'video',
    image: 'hiit cardio',
  },
  {
    id: 6,
    name: 'Yoga Flow',
    category: 'video',
    duration: 40,
    calories: 150,
    difficulty: 'Principiante',
    exercises: 12,
    description: 'Secuencia suave para mejorar movilidad y enfoque.',
    type: 'video',
    image: 'yoga stretching',
  },
] as const;

type AiPlanExercise = {
  id?: string;
  dayIndex: number;
  name: string;
  instructions?: string;
  equipment?: string[];
};

export function Workouts() {
  const [workouts, setWorkouts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [logDialogOpen, setLogDialogOpen] = useState(false);
  const [loggingWorkout, setLoggingWorkout] = useState(false);
  const [startingTemplateId, setStartingTemplateId] = useState<number | null>(null);
  const [logForm, setLogForm] = useState({
    name: '',
    duration: '',
    calories: '',
    intensity: 'Moderado',
    notes: '',
  });
  const [templateFilter, setTemplateFilter] = useState<'todos' | 'video' | 'articulo'>('todos');
  const [aiForm, setAiForm] = useState({
    durationWeeks: '2',
    goalFocus: 'hipertrofia',
    availableEquipment: 'mancuernas, bandas',
  });
  const [aiPlan, setAiPlan] = useState<any>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');

  useEffect(() => {
    loadWorkouts();
  }, []);

  const loadWorkouts = async () => {
    try {
      const response = await api.getWorkouts();
      setWorkouts(response.workouts ?? []);
    } catch (error) {
      console.error('Failed to load workouts:', error);
    } finally {
      setLoading(false);
    }
  };

  const summary = useMemo(() => {
    const totalMinutes = workouts.reduce((sum, workout) => sum + (workout.duration || 0), 0);
    const totalCalories = workouts.reduce((sum, workout) => sum + (workout.calories || 0), 0);
    return {
      sessions: workouts.length,
      totalMinutes,
      totalCalories,
      lastWorkout: workouts[0],
    };
  }, [workouts]);

  const handleLogWorkout = async () => {
    if (!logForm.name.trim()) return;
    setLoggingWorkout(true);
    try {
      await api.logWorkout({
        name: logForm.name.trim(),
        duration: logForm.duration ? Number(logForm.duration) : undefined,
        calories: logForm.calories ? Number(logForm.calories) : undefined,
        intensity: logForm.intensity,
        notes: logForm.notes?.trim() || undefined,
      });
      await loadWorkouts();
      setLogForm({
        name: '',
        duration: '',
        calories: '',
        intensity: logForm.intensity,
        notes: '',
      });
      setLogDialogOpen(false);
    } catch (error) {
      console.error('Failed to log workout', error);
      alert('No se pudo registrar el entrenamiento');
    } finally {
      setLoggingWorkout(false);
    }
  };

  const handleTemplateStart = async (template: (typeof workoutTemplates)[number]) => {
    setStartingTemplateId(template.id);
    try {
      await api.logWorkout({
        name: template.name,
        category: template.category,
        duration: template.duration,
        calories: template.calories,
        difficulty: template.difficulty,
        templateId: template.id,
      });
      await loadWorkouts();
    } catch (error) {
      console.error('Failed to save template workout', error);
      alert('No se pudo registrar el entrenamiento');
    } finally {
      setStartingTemplateId(null);
    }
  };

  const handleGeneratePlan = async () => {
    setAiLoading(true);
    setAiError('');
    try {
      const response = await api.generateWorkoutPlan({
        durationWeeks: Number(aiForm.durationWeeks) || 1,
        goalFocus: aiForm.goalFocus || 'general',
        availableEquipment: aiForm.availableEquipment
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean),
      });
      setAiPlan(response);
    } catch (error: any) {
      console.error('AI workout plan error', error);
      setAiError(error?.message || 'No se pudo generar el plan');
    } finally {
      setAiLoading(false);
    }
  };

  const filteredTemplates =
    templateFilter === 'todos'
      ? workoutTemplates
      : workoutTemplates.filter((template) => template.category === templateFilter);

  if (loading) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="bg-slate-200 rounded-2xl h-32"></div>
        <div className="bg-slate-200 rounded-2xl h-48"></div>
      </div>
    );
  }

  return (
    <div className="space-y-5 sm:space-y-6 pb-24">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-slate-900 text-xl sm:text-3xl">Entrenamientos</h2>
          <p className="text-slate-600 text-sm">Lleva el control de tus sesiones y descubre nuevas ideas</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setLogDialogOpen(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            Registrar
          </Button>
          <Button onClick={handleGeneratePlan} disabled={aiLoading} className="gap-2">
            {aiLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Generando...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Plan IA
              </>
            )}
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base sm:text-lg">Resumen rápido</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 rounded-xl bg-blue-50">
            <p className="text-xs text-slate-600">Sesiones</p>
            <p className="text-2xl font-semibold text-slate-900">{summary.sessions}</p>
          </div>
          <div className="p-3 rounded-xl bg-purple-50">
            <p className="text-xs text-slate-600">Minutos</p>
            <p className="text-2xl font-semibold text-slate-900">{summary.totalMinutes}</p>
          </div>
          <div className="p-3 rounded-xl bg-orange-50">
            <p className="text-xs text-slate-600">Calorías</p>
            <p className="text-2xl font-semibold text-slate-900">{summary.totalCalories}</p>
          </div>
          <div className="p-3 rounded-xl bg-green-50">
            <p className="text-xs text-slate-600">Último</p>
            <p className="text-sm text-slate-900">
              {summary.lastWorkout
                ? new Date(summary.lastWorkout.createdAt).toLocaleDateString('es', {
                    weekday: 'short',
                    day: '2-digit',
                    month: 'short',
                  })
                : '—'}
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="flex items-center justify-between">
            <CardTitle className="text-base sm:text-lg">Historial</CardTitle>
            <Badge variant="secondary" className="gap-1">
              <Activity className="w-3 h-3" />
              {summary.sessions} total
            </Badge>
          </CardHeader>
          <CardContent className="space-y-3">
            {workouts.length === 0 && (
              <div className="p-6 text-center bg-slate-50 rounded-xl">
                <Dumbbell className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-slate-600 text-sm">Aún no registras entrenamientos</p>
              </div>
            )}

            {workouts.map((workout) => (
              <div
                key={workout.id}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50"
              >
                <div>
                  <p className="text-slate-900 font-medium">{workout.name || 'Entrenamiento'}</p>
                  <p className="text-xs text-slate-500">
                    {new Date(workout.createdAt).toLocaleDateString('es', {
                      weekday: 'short',
                      day: '2-digit',
                      month: 'short',
                    })}{' '}
                    · {workout.duration || 0} min
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-slate-900 font-semibold">{workout.calories || 0} kcal</p>
                  <p className="text-xs text-slate-500 uppercase">
                    {workout.intensity || workout.difficulty || '—'}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base sm:text-lg">Plan asistido</CardTitle>
            <p className="text-sm text-slate-500">Define tu objetivo y equipo disponible</p>
          </CardHeader>
          <CardContent className="space-y-3">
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
              <Label>Objetivo</Label>
              <Input
                value={aiForm.goalFocus}
                onChange={(e) => setAiForm({ ...aiForm, goalFocus: e.target.value })}
                placeholder="Hipertrofia, resistencia..."
              />
            </div>
            <div className="space-y-1.5">
              <Label>Equipo disponible (coma)</Label>
              <Input
                value={aiForm.availableEquipment}
                onChange={(e) => setAiForm({ ...aiForm, availableEquipment: e.target.value })}
                placeholder="Mancuernas, ligas..."
              />
            </div>
            {aiError && <p className="text-sm text-red-600">{aiError}</p>}
            <Button onClick={handleGeneratePlan} disabled={aiLoading} className="w-full gap-2">
              {aiLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Consultando...
                </>
              ) : (
                <>
                  <Target className="w-4 h-4" />
                  Generar recomendación
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base sm:text-lg">Inspírate</CardTitle>
          <div className="flex gap-2">
            {(
              [
                { id: 'todos', label: 'Todos' },
                { id: 'video', label: 'Videos' },
                { id: 'articulo', label: 'Artículos' },
              ] as const
            ).map((filter) => (
              <button
                key={filter.id}
                onClick={() => setTemplateFilter(filter.id)}
                className={`px-3 py-1.5 rounded-full text-xs ${
                  templateFilter === filter.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {filteredTemplates.map((template) => (
            <div
              key={template.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow relative"
            >
              <div className="flex h-[110px] sm:h-[120px]">
                <div className="flex-1 p-3 sm:p-4 flex flex-col justify-between min-w-0">
                  <div className="pr-8">
                    <h3 className="text-slate-900 text-base mb-1 line-clamp-1">{template.name}</h3>
                    <p className="text-slate-500 text-xs line-clamp-2 leading-relaxed">
                      {template.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-slate-600 text-xs">
                    {template.duration > 0 && (
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {template.duration} min
                      </span>
                    )}
                    {template.calories > 0 && (
                      <span className="flex items-center gap-1">
                        <Flame className="w-3 h-3 text-orange-500" /> {template.calories} kcal
                      </span>
                    )}
                  </div>
                </div>
                <div className="w-[110px] sm:w-[140px] relative flex-shrink-0">
                  <ImageWithFallback
                    src={`https://source.unsplash.com/200x150/?${template.image}`}
                    alt={template.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  {template.type === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
                        <Play className="w-4 h-4 text-white ml-0.5" />
                      </div>
                    </div>
                  )}
                  {template.type === 'video' && (
                    <div className="absolute top-2 right-2">
                      <Badge variant="secondary" className="text-[10px]">{template.difficulty}</Badge>
                    </div>
                  )}
                </div>
              </div>
              <div className="absolute top-2 left-2">
                <Badge variant="secondary">{template.category === 'video' ? 'Video' : 'Artículo'}</Badge>
              </div>
              <button
                onClick={() => handleTemplateStart(template)}
                className="absolute bottom-3 right-3 bg-slate-900 text-white text-xs px-3 py-1.5 rounded-full flex items-center gap-1"
                disabled={startingTemplateId === template.id}
              >
                {startingTemplateId === template.id ? (
                  <>
                    <Loader2 className="w-3 h-3 animate-spin" /> Guardando...
                  </>
                ) : (
                  <>
                    <Dumbbell className="w-3 h-3" /> Registrar
                  </>
                )}
              </button>
            </div>
          ))}
        </CardContent>
      </Card>

      {aiPlan?.routine && (
        <Card className="border border-emerald-100 bg-emerald-50/60">
          <CardHeader>
            <CardTitle className="text-lg text-emerald-800">{aiPlan.routine.title}</CardTitle>
            <p className="text-sm text-emerald-700">{aiPlan.routine.description}</p>
            <p className="text-xs text-emerald-600">
              Pipeline: {aiPlan.pipeline?.join(' → ') || 'planificador'}
            </p>
          </CardHeader>
          <CardContent className="space-y-3">
            {(aiPlan.routine.exercises as AiPlanExercise[] | undefined ?? []).slice(0, 5).map((exercise) => {
              const imgSrc = `https://source.unsplash.com/200x200/?${encodeURIComponent(
                exercise.name || 'fitness training',
              )}`;
              return (
                <div key={exercise.id ?? `${exercise.dayIndex}-${exercise.name}`} className="p-3 bg-white rounded-xl flex gap-3">
                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-emerald-100 flex-shrink-0">
                    <ImageWithFallback
                      src={imgSrc}
                      alt={exercise.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-slate-900 font-medium">{exercise.name}</p>
                    <p className="text-xs text-slate-500 line-clamp-2">{exercise.instructions}</p>
                  </div>
                  <p className="text-xs text-slate-500 text-right">
                    Día {exercise.dayIndex + 1}
                    <br />
                    {exercise.equipment?.join(', ') || 'Sin equipo'}
                  </p>
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}

      <Dialog open={logDialogOpen} onOpenChange={setLogDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Registrar entrenamiento</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label>Nombre</Label>
              <Input
                value={logForm.name}
                onChange={(e) => setLogForm({ ...logForm, name: e.target.value })}
                placeholder="Sesión full body"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Duración (min)</Label>
                <Input
                  type="number"
                  min={0}
                  value={logForm.duration}
                  onChange={(e) => setLogForm({ ...logForm, duration: e.target.value })}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Calorías</Label>
                <Input
                  type="number"
                  min={0}
                  value={logForm.calories}
                  onChange={(e) => setLogForm({ ...logForm, calories: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Intensidad</Label>
              <select
                value={logForm.intensity}
                onChange={(e) => setLogForm({ ...logForm, intensity: e.target.value })}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="Baja">Baja</option>
                <option value="Moderado">Moderada</option>
                <option value="Alta">Alta</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <Label>Notas</Label>
              <Textarea
                rows={3}
                value={logForm.notes}
                onChange={(e) => setLogForm({ ...logForm, notes: e.target.value })}
                placeholder="Sensaciones, peso utilizado, observaciones..."
              />
            </div>
          </div>
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setLogDialogOpen(false)} disabled={loggingWorkout}>
              Cancelar
            </Button>
            <Button onClick={handleLogWorkout} disabled={loggingWorkout || !logForm.name.trim()}>
              {loggingWorkout ? (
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
