import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useMyMissions, useCompleteMissionStep, useCompleteMission } from '../hooks/useMissions';
import { ArrowLeft, CheckCircle2, Circle, CircleDollarSign, Lightbulb, Network, Award, Heart, ShieldCheck, Play } from 'lucide-react';
import { motion } from 'motion/react';

const CAPITAL_ICONS = {
  ECONOMIC: { icon: CircleDollarSign, color: 'text-amber-500', bg: 'bg-amber-100', label: 'Econômico' },
  CULTURAL: { icon: Lightbulb, color: 'text-blue-500', bg: 'bg-blue-100', label: 'Cultural' },
  SOCIAL: { icon: Network, color: 'text-emerald-500', bg: 'bg-emerald-100', label: 'Social' },
  SYMBOLIC: { icon: Award, color: 'text-purple-500', bg: 'bg-purple-100', label: 'Simbólico' },
  EMOTIONAL: { icon: Heart, color: 'text-rose-500', bg: 'bg-rose-100', label: 'Emocional' },
};

export function MissionDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: myMissions, isLoading } = useMyMissions();
  const completeStepMutation = useCompleteMissionStep();
  const completeMissionMutation = useCompleteMission();

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto p-6 flex justify-center mt-20">
        <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const userMission = myMissions?.find(um => um.mission.id === id);

  if (!userMission) {
    return (
      <div className="max-w-4xl mx-auto p-6 text-center mt-20">
        <h2 className="text-2xl font-bold mb-4">Missão não encontrada</h2>
        <Link to="/app" className="text-amber-600 hover:underline">Voltar para o Dashboard</Link>
      </div>
    );
  }

  const { mission, progress, status } = userMission;
  const isFullyCompleted = status === 'COMPLETED';
  const allStepsDone = progress.completedSteps === progress.totalSteps;

  const handleCompleteStep = (stepId: string) => {
    completeStepMutation.mutate({ missionId: mission.id, stepId });
  };

  const handleCompleteMission = () => {
    completeMissionMutation.mutate(mission.id, {
      onSuccess: () => {
        // We can navigate back or show a success toast. Let's just navigate to dashboard to see capitals update
        navigate('/app');
      }
    });
  };

  return (
    <div className="max-w-3xl mx-auto p-6 md:p-8 space-y-8 pb-32">
      <Link to="/app" className="inline-flex items-center gap-2 text-stone-500 hover:text-stone-900 font-medium transition-colors">
        <ArrowLeft className="w-4 h-4" /> Voltar
      </Link>

      <header className="space-y-4">
        <div className="flex items-center gap-3">
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
              isFullyCompleted ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
          }`}>
            {isFullyCompleted ? 'Concluída' : 'Em Andamento'}
          </span>
          <span className="text-xs font-bold text-stone-400 uppercase tracking-wide">
            {mission.difficulty === 'EASY' ? 'Fácil' : mission.difficulty === 'MEDIUM' ? 'Médio' : 'Difícil'}
          </span>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-stone-900 leading-tight">
          {mission.title}
        </h1>
        
        <p className="text-lg text-stone-600">
          {mission.description}
        </p>

        {/* Rewards */}
        {mission.rewards && mission.rewards.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="text-sm font-bold text-stone-500 uppercase">Recompensas:</span>
            {mission.rewards.map(reward => {
              const typeName = reward.capitalType?.name as keyof typeof CAPITAL_ICONS || 'ECONOMIC';
              const config = CAPITAL_ICONS[typeName];
              const Icon = config ? config.icon : CircleDollarSign;
              return (
                <div key={reward.id} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg ${config?.bg} ${config?.color} text-sm font-bold`}>
                  <Icon className="w-4 h-4" />
                  <span>+{reward.points} {config?.label}</span>
                </div>
              );
            })}
          </div>
        )}
      </header>

      {/* Progress Bar */}
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-stone-200 shadow-sm">
        <div className="flex justify-between text-sm font-bold text-stone-700 mb-3">
          <span>Seu Progresso</span>
          <span>{progress.completedSteps} de {progress.totalSteps} passos</span>
        </div>
        <div className="h-4 bg-stone-100 rounded-full overflow-hidden mb-8">
          <div 
            className="h-full bg-amber-500 transition-all duration-1000 ease-out rounded-full" 
            style={{ width: `${progress.percentage}%` }}
          />
        </div>

        {/* Steps List */}
        <div className="space-y-4">
          {mission.steps.map((step, index) => {
            const isStepCompleted = step.isCompleted;
            const isStepLoading = completeStepMutation.isPending && completeStepMutation.variables?.stepId === step.id;

            return (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`flex gap-4 p-4 rounded-2xl border transition-all ${
                  isStepCompleted ? 'bg-emerald-50 border-emerald-100' : 'bg-white border-stone-100 hover:border-amber-200'
                }`}
              >
                <div className="flex-shrink-0 mt-1">
                  {isStepCompleted ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                  ) : (
                    <Circle className="w-6 h-6 text-stone-300" />
                  )}
                </div>
                
                <div className="flex-grow">
                  <h3 className={`font-bold text-lg mb-1 ${isStepCompleted ? 'text-emerald-900 line-through opacity-70' : 'text-stone-900'}`}>
                    {step.title}
                  </h3>
                  <p className={`text-sm ${isStepCompleted ? 'text-emerald-700 opacity-70' : 'text-stone-600'}`}>
                    {step.description}
                  </p>
                </div>

                <div className="flex-shrink-0 self-center ml-4">
                  {!isStepCompleted && (
                    <button
                      onClick={() => handleCompleteStep(step.id)}
                      disabled={isStepLoading}
                      className="px-4 py-2 bg-stone-100 hover:bg-amber-100 hover:text-amber-700 text-stone-600 text-sm font-bold rounded-xl transition-colors disabled:opacity-50"
                    >
                      {isStepLoading ? 'Concluindo...' : 'Concluir'}
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
        
        {completeStepMutation.isError && (
          <div className="mt-6 p-4 bg-red-50 text-red-600 rounded-xl font-medium border border-red-100 text-sm">
            Ocorreu um erro ao concluir a etapa. Tente novamente.
          </div>
        )}
      </div>

      {/* Completion Action */}
      {allStepsDone && !isFullyCompleted && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 w-full max-w-md px-6 z-50"
        >
          <button
            onClick={handleCompleteMission}
            disabled={completeMissionMutation.isPending}
            className="w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 rounded-2xl shadow-xl shadow-emerald-500/20 transition-all text-lg"
          >
            {completeMissionMutation.isPending ? (
              <span className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <>
                <ShieldCheck className="w-6 h-6" /> Resgatar Recompensas
              </>
            )}
          </button>
          
          {completeMissionMutation.isError && (
            <div className="mt-4 p-3 bg-red-50 text-red-600 rounded-xl font-medium border border-red-100 text-sm text-center">
              Ocorreu um erro ao concluir a missão. Tente novamente.
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}
