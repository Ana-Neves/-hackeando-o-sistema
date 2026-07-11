import React from 'react';
import { Target, ArrowRight, CircleDollarSign, Lightbulb, Network, Award, Heart, Play } from 'lucide-react';
import { Mission, MissionProgress } from '../types/mission.types';

const CAPITAL_ICONS = {
  ECONOMIC: { icon: CircleDollarSign, color: 'text-amber-500', bg: 'bg-amber-100', label: 'Econômico' },
  CULTURAL: { icon: Lightbulb, color: 'text-blue-500', bg: 'bg-blue-100', label: 'Cultural' },
  SOCIAL: { icon: Network, color: 'text-emerald-500', bg: 'bg-emerald-100', label: 'Social' },
  SYMBOLIC: { icon: Award, color: 'text-purple-500', bg: 'bg-purple-100', label: 'Simbólico' },
  EMOTIONAL: { icon: Heart, color: 'text-rose-500', bg: 'bg-rose-100', label: 'Emocional' },
};

interface MissionCardProps {
  mission: Mission;
  progress?: MissionProgress;
  status?: 'AVAILABLE' | 'IN_PROGRESS' | 'COMPLETED';
  onAction: () => void;
  isLoading?: boolean;
}

export function MissionCard({ mission, progress, status = 'AVAILABLE', onAction, isLoading }: MissionCardProps) {
  const isCompleted = status === 'COMPLETED';
  const isInProgress = status === 'IN_PROGRESS';

  return (
    <div className={`bg-white border rounded-3xl p-6 md:p-8 relative overflow-hidden transition-all ${
      isInProgress ? 'border-amber-200 shadow-md shadow-amber-50' : 'border-stone-200 hover:shadow-md'
    }`}>
      {/* Background Decorator */}
      {isInProgress && (
        <div className="absolute top-0 right-0 p-8 opacity-5">
          <Target className="w-48 h-48 text-amber-500" />
        </div>
      )}

      <div className="relative z-10">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
              isInProgress ? 'bg-amber-100 text-amber-800' : 
              isCompleted ? 'bg-emerald-100 text-emerald-800' : 
              'bg-stone-100 text-stone-600'
            }`}>
              {isInProgress ? 'Em Andamento' : isCompleted ? 'Concluída' : 'Nova Missão'}
            </span>
            <span className="text-xs font-bold text-stone-400 uppercase tracking-wide">
              {mission.difficulty === 'EASY' ? 'Fácil' : mission.difficulty === 'MEDIUM' ? 'Médio' : 'Difícil'}
            </span>
          </div>
          
          {/* Rewards */}
          {mission.rewards && mission.rewards.length > 0 && (
            <div className="flex items-center gap-1">
              {mission.rewards.map(reward => {
                const typeName = reward.capitalType?.name as keyof typeof CAPITAL_ICONS || 'ECONOMIC';
                const config = CAPITAL_ICONS[typeName];
                const Icon = config ? config.icon : CircleDollarSign;
                return (
                  <div key={reward.id} className={`flex items-center gap-1 px-2 py-1 rounded-lg ${config?.bg} ${config?.color} text-xs font-bold`} title={`+${reward.points} ${config?.label}`}>
                    <Icon className="w-3 h-3" />
                    <span>+{reward.points}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <h3 className="text-2xl font-bold text-stone-900 mb-2 leading-tight">
          {mission.title}
        </h3>
        
        <p className="text-stone-600 mb-6 max-w-lg line-clamp-2">
          {mission.description}
        </p>

        {/* Progress Bar */}
        {progress && (
          <div className="mb-6 max-w-md">
            <div className="flex justify-between text-sm font-bold text-stone-700 mb-2">
              <span>Progresso</span>
              <span>{progress.completedSteps} de {progress.totalSteps} passos</span>
            </div>
            <div className="h-3 bg-stone-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-amber-500 transition-all duration-1000 ease-out rounded-full" 
                style={{ width: `${progress.percentage}%` }}
              />
            </div>
          </div>
        )}

        <button 
          onClick={onAction}
          disabled={isLoading || isCompleted}
          className={`px-6 py-3 rounded-xl font-bold transition-all inline-flex items-center gap-2 ${
            isCompleted ? 'bg-stone-100 text-stone-400 cursor-not-allowed' :
            isInProgress ? 'bg-amber-500 hover:bg-amber-600 text-white shadow-sm' :
            'bg-stone-900 hover:bg-stone-800 text-white shadow-sm'
          } ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
        >
          {isLoading ? (
            <span className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></span>
          ) : isCompleted ? (
            'Missão Concluída'
          ) : isInProgress ? (
            <>Continuar Missão <ArrowRight className="w-5 h-5" /></>
          ) : (
            <>Começar Missão <Play className="w-5 h-5" /></>
          )}
        </button>
      </div>
    </div>
  );
}
