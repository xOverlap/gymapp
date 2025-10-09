import { useState } from 'react';
import { Button } from './ui/button';
import { ChevronLeft, Dumbbell } from 'lucide-react';
import { api } from '../utils/api';
import { Progress } from './ui/progress';
import logoImage from 'figma:asset/68cf0a1ab689a31ac684ae56a30db21d3313e184.png';

interface OnboardingProps {
  onComplete: () => void;
}

export function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    gender: '',
    age: 25,
    weight: 70,
    height: 170,
    weightUnit: 'kg',
    goal: '',
    activityLevel: '',
  });
  const [loading, setLoading] = useState(false);

  const handleComplete = async () => {
    setLoading(true);
    try {
      await api.updateStats({
        ...data,
        goals: {
          calories: 2200,
          protein: 165,
          carbs: 220,
          fats: 73,
          steps: 10000,
          activeMinutes: 60,
          water: 8,
        },
      });
      onComplete();
    } catch (error) {
      console.error('Failed to save onboarding data:', error);
      alert('Error al guardar los datos');
    } finally {
      setLoading(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return <GenderStep data={data} setData={setData} />;
      case 2:
        return <AgeStep data={data} setData={setData} />;
      case 3:
        return <WeightStep data={data} setData={setData} />;
      case 4:
        return <HeightStep data={data} setData={setData} />;
      case 5:
        return <GoalStep data={data} setData={setData} />;
      case 6:
        return <ActivityLevelStep data={data} setData={setData} />;
      default:
        return null;
    }
  };

  const canContinue = () => {
    switch (step) {
      case 1:
        return !!data.gender;
      case 5:
        return !!data.goal;
      case 6:
        return !!data.activityLevel;
      default:
        return true;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex flex-col">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {step > 1 ? (
                <button
                  onClick={() => setStep(step - 1)}
                  className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
                >
                  <ChevronLeft className="w-5 h-5" />
                  <span className="text-sm">Atrás</span>
                </button>
              ) : (
                <div className="flex items-center gap-3">
                  <img src={logoImage} alt="GymApp Logo" className="w-12 h-12 object-contain" />
                  <h1 className="text-xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                    GymApp
                  </h1>
                </div>
              )}
            </div>
            <div className="text-sm text-slate-500">
              Paso {step} de 6
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="px-4 sm:px-6 lg:px-8 pt-4">
        <div className="max-w-2xl mx-auto">
          <Progress value={(step / 6) * 100} className="h-2" />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-between px-4 sm:px-6 lg:px-8 py-8">
        <div className="w-full max-w-2xl">
          {renderStep()}
        </div>

        {/* Continue Button */}
        <Button
          onClick={() => {
            if (step < 6) {
              setStep(step + 1);
            } else {
              handleComplete();
            }
          }}
          disabled={loading || !canContinue()}
          className="w-full max-w-md h-12 sm:h-14 text-base sm:text-lg mt-8"
        >
          {loading ? 'Guardando...' : step === 6 ? 'Finalizar Configuración' : 'Continuar'}
        </Button>
      </div>
    </div>
  );
}

function GenderStep({ data, setData }: any) {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-slate-900 text-2xl sm:text-3xl mb-2">¿Cuál es tu género?</h2>
        <p className="text-slate-600 text-sm sm:text-base">
          Esto nos ayuda a personalizar tu plan de entrenamiento y nutrición
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
        <button
          onClick={() => setData({ ...data, gender: 'male' })}
          className={`p-6 sm:p-8 rounded-2xl transition-all ${
            data.gender === 'male'
              ? 'bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg shadow-blue-500/30 border-2 border-blue-600'
              : 'bg-white border-2 border-slate-200 hover:border-blue-300 hover:shadow-md'
          }`}
        >
          <div className="flex flex-col items-center gap-4">
            <div
              className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center transition-all ${
                data.gender === 'male' ? 'bg-white/20' : 'bg-blue-50'
              }`}
            >
              <svg
                className="w-10 h-10 sm:w-12 sm:h-12"
                fill="none"
                stroke={data.gender === 'male' ? 'white' : '#3b82f6'}
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <circle cx="10" cy="14" r="6" />
                <path d="M14 8l6-6M20 2h-6M20 2v6" />
              </svg>
            </div>
            <span className={`text-lg sm:text-xl ${data.gender === 'male' ? 'text-white' : 'text-slate-900'}`}>
              Masculino
            </span>
          </div>
        </button>

        <button
          onClick={() => setData({ ...data, gender: 'female' })}
          className={`p-6 sm:p-8 rounded-2xl transition-all ${
            data.gender === 'female'
              ? 'bg-gradient-to-br from-purple-500 to-purple-600 shadow-lg shadow-purple-500/30 border-2 border-purple-600'
              : 'bg-white border-2 border-slate-200 hover:border-purple-300 hover:shadow-md'
          }`}
        >
          <div className="flex flex-col items-center gap-4">
            <div
              className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center transition-all ${
                data.gender === 'female' ? 'bg-white/20' : 'bg-purple-50'
              }`}
            >
              <svg
                className="w-10 h-10 sm:w-12 sm:h-12"
                fill="none"
                stroke={data.gender === 'female' ? 'white' : '#a855f7'}
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="8" r="6" />
                <path d="M12 14v8M9 19h6" />
              </svg>
            </div>
            <span className={`text-lg sm:text-xl ${data.gender === 'female' ? 'text-white' : 'text-slate-900'}`}>
              Femenino
            </span>
          </div>
        </button>
      </div>
    </div>
  );
}

function AgeStep({ data, setData }: any) {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-slate-900 text-2xl sm:text-3xl mb-2">¿Cuántos años tienes?</h2>
        <p className="text-slate-600 text-sm sm:text-base">
          Necesitamos tu edad para calcular tus necesidades calóricas
        </p>
      </div>

      <div className="bg-white rounded-2xl p-8 sm:p-12 shadow-sm border border-slate-200">
        <div className="text-center mb-8">
          <div className="text-6xl sm:text-7xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {data.age}
          </div>
          <div className="text-slate-500 text-lg mt-2">años</div>
        </div>

        <div className="space-y-4">
          <input
            type="range"
            min="15"
            max="100"
            value={data.age}
            onChange={(e) => setData({ ...data, age: parseInt(e.target.value) })}
            className="w-full h-3 bg-gradient-to-r from-blue-200 to-purple-200 rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, rgb(59 130 246) 0%, rgb(168 85 247) ${((data.age - 15) / (100 - 15)) * 100}%, rgb(226 232 240) ${((data.age - 15) / (100 - 15)) * 100}%, rgb(226 232 240) 100%)`
            }}
          />
          <div className="flex justify-between text-sm text-slate-500">
            <span>15</span>
            <span>100</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function WeightStep({ data, setData }: any) {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-slate-900 text-2xl sm:text-3xl mb-2">¿Cuál es tu peso?</h2>
        <p className="text-slate-600 text-sm sm:text-base">
          Esta información nos ayuda a personalizar tu plan nutricional
        </p>
      </div>

      <div className="bg-white rounded-2xl p-8 sm:p-12 shadow-sm border border-slate-200">
        {/* Unit selector */}
        <div className="flex justify-center mb-8">
          <div className="bg-slate-100 rounded-xl p-1 flex gap-1">
            <button
              onClick={() => setData({ ...data, weightUnit: 'kg' })}
              className={`px-6 py-2.5 rounded-lg transition-all text-sm ${
                data.weightUnit === 'kg'
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              KG
            </button>
            <button
              onClick={() => setData({ ...data, weightUnit: 'lb' })}
              className={`px-6 py-2.5 rounded-lg transition-all text-sm ${
                data.weightUnit === 'lb'
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              LB
            </button>
          </div>
        </div>

        <div className="text-center mb-8">
          <div className="text-6xl sm:text-7xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {data.weight}
          </div>
          <div className="text-slate-500 text-lg mt-2">{data.weightUnit}</div>
        </div>

        <div className="space-y-4">
          <input
            type="range"
            min="40"
            max="200"
            value={data.weight}
            onChange={(e) => setData({ ...data, weight: parseInt(e.target.value) })}
            className="w-full h-3 rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, rgb(249 115 22) 0%, rgb(34 197 94) ${((data.weight - 40) / (200 - 40)) * 100}%, rgb(226 232 240) ${((data.weight - 40) / (200 - 40)) * 100}%, rgb(226 232 240) 100%)`
            }}
          />
          <div className="flex justify-between text-sm text-slate-500">
            <span>40</span>
            <span>200</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeightStep({ data, setData }: any) {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-slate-900 text-2xl sm:text-3xl mb-2">¿Cuál es tu altura?</h2>
        <p className="text-slate-600 text-sm sm:text-base">
          Esta información nos ayuda a calcular tu IMC y necesidades calóricas
        </p>
      </div>

      <div className="bg-white rounded-2xl p-8 sm:p-12 shadow-sm border border-slate-200">
        <div className="text-center mb-8">
          <div className="text-6xl sm:text-7xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {data.height}
          </div>
          <div className="text-slate-500 text-lg mt-2">cm</div>
        </div>

        <div className="space-y-4">
          <input
            type="range"
            min="140"
            max="220"
            value={data.height}
            onChange={(e) => setData({ ...data, height: parseInt(e.target.value) })}
            className="w-full h-3 rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, rgb(59 130 246) 0%, rgb(168 85 247) ${((data.height - 140) / (220 - 140)) * 100}%, rgb(226 232 240) ${((data.height - 140) / (220 - 140)) * 100}%, rgb(226 232 240) 100%)`
            }}
          />
          <div className="flex justify-between text-sm text-slate-500">
            <span>140 cm</span>
            <span>220 cm</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function GoalStep({ data, setData }: any) {
  const goals = [
    { id: 'lose_weight', label: 'Perder Peso', icon: '🎯', color: 'from-orange-500 to-red-500' },
    { id: 'gain_weight', label: 'Ganar Peso', icon: '📈', color: 'from-green-500 to-emerald-500' },
    { id: 'muscle_gain', label: 'Ganar Masa Muscular', icon: '💪', color: 'from-blue-500 to-indigo-500' },
    { id: 'shape_body', label: 'Tonificar Cuerpo', icon: '✨', color: 'from-purple-500 to-pink-500' },
    { id: 'maintain', label: 'Mantener Peso', icon: '⚖️', color: 'from-cyan-500 to-blue-500' },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-slate-900 text-2xl sm:text-3xl mb-2">¿Cuál es tu objetivo?</h2>
        <p className="text-slate-600 text-sm sm:text-base">
          Selecciona tu meta principal para personalizar tu plan
        </p>
      </div>

      <div className="space-y-3">
        {goals.map((goal) => (
          <button
            key={goal.id}
            onClick={() => setData({ ...data, goal: goal.id })}
            className={`w-full flex items-center gap-4 p-4 sm:p-5 rounded-xl transition-all ${
              data.goal === goal.id
                ? `bg-gradient-to-r ${goal.color} text-white shadow-lg`
                : 'bg-white border-2 border-slate-200 text-slate-900 hover:border-blue-300 hover:shadow-md'
            }`}
          >
            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${
              data.goal === goal.id ? 'bg-white/20' : 'bg-slate-100'
            }`}>
              {goal.icon}
            </div>
            <span className="text-base sm:text-lg flex-1 text-left">{goal.label}</span>
            {data.goal === goal.id && (
              <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center">
                <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

function ActivityLevelStep({ data, setData }: any) {
  const levels = [
    { 
      id: 'sedentary', 
      label: 'Sedentario', 
      description: 'Poco o ningún ejercicio',
      icon: '🪑',
      color: 'from-slate-500 to-slate-600'
    },
    { 
      id: 'light', 
      label: 'Ligero', 
      description: '1-3 días por semana',
      icon: '🚶',
      color: 'from-blue-500 to-blue-600'
    },
    { 
      id: 'moderate', 
      label: 'Moderado', 
      description: '3-5 días por semana',
      icon: '🏃',
      color: 'from-green-500 to-green-600'
    },
    { 
      id: 'active', 
      label: 'Activo', 
      description: '6-7 días por semana',
      icon: '💪',
      color: 'from-orange-500 to-orange-600'
    },
    { 
      id: 'very_active', 
      label: 'Muy Activo', 
      description: 'Ejercicio intenso diario',
      icon: '🔥',
      color: 'from-red-500 to-red-600'
    },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-slate-900 text-2xl sm:text-3xl mb-2">Nivel de Actividad Física</h2>
        <p className="text-slate-600 text-sm sm:text-base">
          Esto nos ayuda a ajustar tus necesidades calóricas
        </p>
      </div>

      <div className="space-y-3">
        {levels.map((level) => (
          <button
            key={level.id}
            onClick={() => setData({ ...data, activityLevel: level.id })}
            className={`w-full flex items-center gap-4 p-4 sm:p-5 rounded-xl transition-all ${
              data.activityLevel === level.id
                ? `bg-gradient-to-r ${level.color} text-white shadow-lg`
                : 'bg-white border-2 border-slate-200 text-slate-900 hover:border-blue-300 hover:shadow-md'
            }`}
          >
            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${
              data.activityLevel === level.id ? 'bg-white/20' : 'bg-slate-100'
            }`}>
              {level.icon}
            </div>
            <div className="flex-1 text-left">
              <div className="text-base sm:text-lg">{level.label}</div>
              <div className={`text-xs sm:text-sm ${data.activityLevel === level.id ? 'text-white/80' : 'text-slate-500'}`}>
                {level.description}
              </div>
            </div>
            {data.activityLevel === level.id && (
              <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center">
                <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}