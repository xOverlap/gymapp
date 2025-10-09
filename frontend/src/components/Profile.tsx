import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { User, Edit2, Save, X } from 'lucide-react';
import { api } from '../utils/api';

export function Profile() {
  const [profile, setProfile] = useState<any>(null);
  const [stats, setStats] = useState<any>(null);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editedData, setEditedData] = useState<any>({});

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await api.getProfile();
      setProfile(data.profile);
      setStats(data.stats);
      setEditedData({
        name: data.profile?.name || '',
        weight: data.stats?.weight || 70,
        height: data.stats?.height || 170,
        age: data.stats?.age || 25,
        gender: data.stats?.gender || 'other',
        goal: data.stats?.goal || '',
        activityLevel: data.stats?.activityLevel || '',
        weightUnit: data.stats?.weightUnit || 'kg',
      });
    } catch (error) {
      console.error('Failed to load profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await api.updateStats({
        name: editedData.name,
        weight: editedData.weight,
        height: editedData.height,
        age: editedData.age,
        gender: editedData.gender,
        goal: editedData.goal,
        activityLevel: editedData.activityLevel,
        weightUnit: editedData.weightUnit,
      });

      await loadProfile();
      setEditing(false);
    } catch (error) {
      console.error('Failed to save profile:', error);
      alert('Error al guardar los cambios');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    window.location.reload();
  };

  if (loading) {
    return (
      <div className="space-y-4 pb-24 animate-pulse">
        <div className="bg-slate-200 rounded-xl h-32"></div>
        <div className="bg-slate-200 rounded-xl h-64"></div>
      </div>
    );
  }

  const calculateBMI = () => {
    if (!stats?.weight || !stats?.height) return '-';
    const heightInMeters = stats.height / 100;
    const bmi = stats.weight / (heightInMeters * heightInMeters);
    return bmi.toFixed(1);
  };

  const getGoalLabel = (goalId: string) => {
    const goals: any = {
      'lose_weight': 'Perder Peso',
      'gain_weight': 'Ganar Peso',
      'muscle_gain': 'Ganar Masa Muscular',
      'shape_body': 'Tonificar Cuerpo',
      'maintain': 'Mantener Peso',
    };
    return goals[goalId] || 'No especificado';
  };

  const getActivityLabel = (activityId: string) => {
    const activities: any = {
      'sedentary': 'Sedentario',
      'light': 'Ligero',
      'moderate': 'Moderado',
      'active': 'Activo',
      'very_active': 'Muy Activo',
    };
    return activities[activityId] || 'No especificado';
  };

  return (
    <div className="space-y-4 sm:space-y-6 pb-24">
      {/* Header */}
      <div>
        <h2 className="text-slate-900 text-xl sm:text-3xl">Perfil</h2>
        <p className="text-slate-600 text-sm sm:text-base">Administra tu información personal</p>
      </div>

      {/* Profile Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>
              <div>
                <CardTitle className="text-base sm:text-xl">{profile?.name || 'Usuario'}</CardTitle>
                <p className="text-xs sm:text-sm text-slate-500">{profile?.email}</p>
              </div>
            </div>
            {!editing ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setEditing(true)}
                className="gap-2"
              >
                <Edit2 className="w-4 h-4" />
                <span className="hidden sm:inline">Editar</span>
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setEditing(false);
                    setEditedData({
                      name: profile?.name || '',
                      weight: stats?.weight || 70,
                      height: stats?.height || 170,
                      age: stats?.age || 25,
                      gender: stats?.gender || 'other',
                      goal: stats?.goal || '',
                      activityLevel: stats?.activityLevel || '',
                      weightUnit: stats?.weightUnit || 'kg',
                    });
                  }}
                  className="gap-2"
                >
                  <X className="w-4 h-4" />
                  <span className="hidden sm:inline">Cancelar</span>
                </Button>
                <Button
                  size="sm"
                  onClick={handleSave}
                  disabled={saving}
                  className="gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span className="hidden sm:inline">{saving ? 'Guardando...' : 'Guardar'}</span>
                </Button>
              </div>
            )}
          </div>
        </CardHeader>
      </Card>

      {/* Personal Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base sm:text-lg">Información Personal</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {editing ? (
            <>
              <div className="space-y-2">
                <Label htmlFor="name">Nombre</Label>
                <Input
                  id="name"
                  value={editedData.name}
                  onChange={(e) => setEditedData({ ...editedData, name: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="age">Edad</Label>
                  <Input
                    id="age"
                    type="number"
                    value={editedData.age}
                    onChange={(e) => setEditedData({ ...editedData, age: parseInt(e.target.value) })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="gender">Género</Label>
                  <select
                    id="gender"
                    value={editedData.gender}
                    onChange={(e) => setEditedData({ ...editedData, gender: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm"
                  >
                    <option value="male">Masculino</option>
                    <option value="female">Femenino</option>
                    <option value="other">Otro</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="weight">Peso</Label>
                  <div className="flex gap-2">
                    <Input
                      id="weight"
                      type="number"
                      value={editedData.weight}
                      onChange={(e) => setEditedData({ ...editedData, weight: parseFloat(e.target.value) })}
                      className="flex-1"
                    />
                    <select
                      value={editedData.weightUnit}
                      onChange={(e) => setEditedData({ ...editedData, weightUnit: e.target.value })}
                      className="px-3 py-2 border border-slate-300 rounded-md text-sm"
                    >
                      <option value="kg">KG</option>
                      <option value="lb">LB</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="height">Altura (cm)</Label>
                  <Input
                    id="height"
                    type="number"
                    value={editedData.height}
                    onChange={(e) => setEditedData({ ...editedData, height: parseFloat(e.target.value) })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="goal">Objetivo</Label>
                <select
                  id="goal"
                  value={editedData.goal}
                  onChange={(e) => setEditedData({ ...editedData, goal: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm"
                >
                  <option value="">Selecciona un objetivo</option>
                  <option value="lose_weight">🎯 Perder Peso</option>
                  <option value="gain_weight">📈 Ganar Peso</option>
                  <option value="muscle_gain">💪 Ganar Masa Muscular</option>
                  <option value="shape_body">✨ Tonificar Cuerpo</option>
                  <option value="maintain">⚖️ Mantener Peso</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="activityLevel">Nivel de Actividad Física</Label>
                <select
                  id="activityLevel"
                  value={editedData.activityLevel}
                  onChange={(e) => setEditedData({ ...editedData, activityLevel: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm"
                >
                  <option value="">Selecciona tu nivel</option>
                  <option value="sedentary">🪑 Sedentario - Poco o ningún ejercicio</option>
                  <option value="light">🚶 Ligero - 1-3 días por semana</option>
                  <option value="moderate">🏃 Moderado - 3-5 días por semana</option>
                  <option value="active">💪 Activo - 6-7 días por semana</option>
                  <option value="very_active">🔥 Muy Activo - Ejercicio intenso diario</option>
                </select>
              </div>
            </>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="text-xs sm:text-sm text-slate-600">Edad</p>
                <p className="text-lg sm:text-xl text-slate-900">{stats?.age || '-'} años</p>
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="text-xs sm:text-sm text-slate-600">Género</p>
                <p className="text-lg sm:text-xl text-slate-900">
                  {stats?.gender === 'male' ? 'Masculino' : stats?.gender === 'female' ? 'Femenino' : 'Otro'}
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="text-xs sm:text-sm text-slate-600">Peso</p>
                <p className="text-lg sm:text-xl text-slate-900">{stats?.weight || '-'} {stats?.weightUnit || 'kg'}</p>
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="text-xs sm:text-sm text-slate-600">Altura</p>
                <p className="text-lg sm:text-xl text-slate-900">{stats?.height || '-'} cm</p>
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="text-xs sm:text-sm text-slate-600">IMC</p>
                <p className="text-lg sm:text-xl text-slate-900">{calculateBMI()}</p>
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="text-xs sm:text-sm text-slate-600">Objetivo</p>
                <p className="text-sm sm:text-base text-slate-900">{getGoalLabel(stats?.goal)}</p>
              </div>

              <div className="p-4 bg-slate-50 rounded-lg col-span-2">
                <p className="text-xs sm:text-sm text-slate-600">Nivel de Actividad Física</p>
                <p className="text-base sm:text-lg text-slate-900">{getActivityLabel(stats?.activityLevel)}</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Goals */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base sm:text-lg">Objetivos Diarios</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="p-3 sm:p-4 bg-orange-50 rounded-lg">
              <p className="text-xs sm:text-sm text-slate-600">Calorías</p>
              <p className="text-base sm:text-xl text-slate-900">{stats?.goals?.calories || 2200} kcal</p>
            </div>

            <div className="p-3 sm:p-4 bg-blue-50 rounded-lg">
              <p className="text-xs sm:text-sm text-slate-600">Proteína</p>
              <p className="text-base sm:text-xl text-slate-900">{stats?.goals?.protein || 165}g</p>
            </div>

            <div className="p-3 sm:p-4 bg-green-50 rounded-lg">
              <p className="text-xs sm:text-sm text-slate-600">Pasos</p>
              <p className="text-base sm:text-xl text-slate-900">{(stats?.goals?.steps || 10000).toLocaleString()}</p>
            </div>

            <div className="p-3 sm:p-4 bg-purple-50 rounded-lg">
              <p className="text-xs sm:text-sm text-slate-600">Minutos Activos</p>
              <p className="text-base sm:text-xl text-slate-900">{stats?.goals?.activeMinutes || 60} min</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Logout Button */}
      <Button
        variant="outline"
        onClick={handleLogout}
        className="w-full text-red-600 border-red-600 hover:bg-red-50"
      >
        Cerrar Sesión
      </Button>
    </div>
  );
}
