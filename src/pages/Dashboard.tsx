import React from 'react';
import { Target, ArrowRight, CircleDollarSign, Lightbulb, Network, Award, Heart, ChevronRight, Bookmark, BookOpen } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { CapitalsList } from '../components/CapitalsList';
import { MissionCard } from '../components/MissionCard';
import { useAuth } from '../context/AuthContext';
import { useMyMissions, useAvailableMissions, useStartMission } from '../hooks/useMissions';
import { useRecommendedOpportunities, useSavedOpportunities, useSaveOpportunity, useRemoveSavedOpportunity } from '../hooks/useOpportunities';

const CAPITAL_ICONS = {
  ECONOMIC: { icon: CircleDollarSign, color: 'text-amber-500', bg: 'bg-amber-100', label: 'Econômico' },
  CULTURAL: { icon: Lightbulb, color: 'text-blue-500', bg: 'bg-blue-100', label: 'Cultural' },
  SOCIAL: { icon: Network, color: 'text-emerald-500', bg: 'bg-emerald-100', label: 'Social' },
  SYMBOLIC: { icon: Award, color: 'text-purple-500', bg: 'bg-purple-100', label: 'Simbólico' },
  EMOTIONAL: { icon: Heart, color: 'text-rose-500', bg: 'bg-rose-100', label: 'Emocional' },
};

export function Dashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const { data: recommendedData } = useRecommendedOpportunities();
  const { data: savedOpportunitiesData } = useSavedOpportunities();
  const saveMutation = useSaveOpportunity();
  const removeMutation = useRemoveSavedOpportunity();

  const savedOpportunityIds = savedOpportunitiesData?.map(o => o.id) || [];

  const handleToggleSave = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (savedOpportunityIds.includes(id)) {
      removeMutation.mutate(id);
    } else {
      saveMutation.mutate(id);
    }
  };

  const primaryGoal = user?.profile?.goals?.[0] || 'atingir seus objetivos';
  let greetingMessage = `Sua jornada para ${primaryGoal.toLowerCase()} começa aqui.`;
  
  if (user?.profile?.goals?.includes('Conseguir o primeiro emprego') || user?.profile?.goals?.includes('Transição de carreira')) {
    greetingMessage = 'Vamos encontrar oportunidades para o seu próximo passo profissional.';
  } else if (user?.profile?.educationLevel === 'Ensino Médio') {
    greetingMessage = 'Sua jornada rumo à universidade começa aqui.';
  } else if (user?.profile?.educationLevel === 'Faculdade') {
    greetingMessage = 'Sua jornada para crescer na carreira começa aqui.';
  }

  const { data: myMissionsData, isLoading: isLoadingMyMissions } = useMyMissions();
  const { data: availableMissionsData, isLoading: isLoadingAvailable } = useAvailableMissions();
  const startMissionMutation = useStartMission();

  // Determine which mission to show
  // 1. Check if there's any mission IN_PROGRESS
  const inProgressMission = myMissionsData?.find(m => m.status === 'IN_PROGRESS');
  
  // 2. If not, suggest the first available mission that the user hasn't started/completed
  const startedMissionIds = myMissionsData?.map(m => m.missionId) || [];
  const suggestedMission = availableMissionsData?.find(m => !startedMissionIds.includes(m.id));

  const handleStartMission = (missionId: string) => {
    startMissionMutation.mutate(missionId);
  };

  const handleContinueMission = (missionId: string) => {
    navigate(`/app/missions/${missionId}`);
  };

  const recommendedOpportunities = recommendedData || [];

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-8 space-y-8 pb-24">
      {/* Greeting */}
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-stone-900">Olá, {user?.name || 'Estudante'}! 👋</h1>
        <p className="text-stone-500 mt-1">{greetingMessage}</p>
      </header>

      {/* Hero Mission */}
      {isLoadingMyMissions || isLoadingAvailable ? (
        <div className="bg-stone-50 rounded-3xl p-12 flex justify-center border border-stone-200">
          <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : inProgressMission ? (
        <MissionCard 
          mission={inProgressMission.mission}
          progress={inProgressMission.progress}
          status="IN_PROGRESS"
          onAction={() => handleContinueMission(inProgressMission.mission.id)}
        />
      ) : suggestedMission ? (
        <div className="space-y-4">
          <MissionCard 
            mission={suggestedMission}
            status="AVAILABLE"
            onAction={() => handleStartMission(suggestedMission.id)}
            isLoading={startMissionMutation.isPending}
          />
          {startMissionMutation.isError && (
            <p className="text-sm font-bold text-red-500 bg-red-50 p-3 rounded-xl border border-red-100 text-center">
              Ocorreu um erro ao iniciar a missão. Tente novamente.
            </p>
          )}
        </div>
      ) : (
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-stone-50 rounded-3xl p-6 md:p-8 border border-stone-200 relative overflow-hidden flex flex-col items-center justify-center text-center"
        >
          <Target className="w-12 h-12 text-stone-300 mb-4" />
          <h2 className="text-xl font-bold text-stone-900 mb-2">Você completou todas as missões!</h2>
          <p className="text-stone-500 max-w-md">
            Volte mais tarde para novas missões personalizadas.
          </p>
        </motion.section>
      )}

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          {/* Opportunity Radar Preview */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold flex items-center gap-2">
                Recomendado para você
              </h3>
              <Link to="/app/radar" className="text-sm font-bold text-amber-600 hover:text-amber-700 flex items-center">
                Ver Radar <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            
            {recommendedOpportunities.length > 0 ? (
              <div className="space-y-4">
                {recommendedOpportunities.slice(0, 2).map((rec) => {
                  const opp = rec.opportunity;
                  const isSaved = savedOpportunityIds.includes(opp.id);
                  const isMutating = saveMutation.isPending || removeMutation.isPending;

                  return (
                    <div 
                      key={opp.id} 
                      onClick={() => navigate(`/app/radar/${opp.id}`)}
                      className="bg-white border border-stone-200 rounded-2xl p-5 hover:shadow-md transition-shadow group cursor-pointer"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">{opp.category}</span>
                          <h4 className="font-bold text-stone-900 text-lg group-hover:text-amber-600 transition-colors">{opp.title}</h4>
                          <p className="text-sm text-stone-600">{opp.provider}</p>
                          {opp.relatedCapitals && opp.relatedCapitals.length > 0 && (
                            <div className="mt-2">
                              <p className="text-[10px] uppercase font-bold tracking-wider text-stone-400 mb-1">Este conteúdo desenvolve:</p>
                              <CapitalsList capitals={opp.relatedCapitals} showName={false} />
                            </div>
                          )}
                        </div>
                        <div className="bg-amber-100 text-amber-800 px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1">
                          {rec.compatibilityScore}% Match
                        </div>
                      </div>
                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-sm text-stone-500 font-medium">Prazo: {opp.deadline ? new Date(opp.deadline).toLocaleDateString('pt-BR') : 'Sem prazo'}</span>
                        <button 
                          onClick={(e) => handleToggleSave(e, opp.id)}
                          disabled={isMutating}
                          className={`transition-colors p-2 rounded-lg ${isSaved ? 'text-amber-600 bg-amber-50' : 'text-stone-400 hover:text-amber-500 hover:bg-stone-50'} ${isMutating ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                          <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
               <div className="bg-white border border-stone-200 rounded-2xl p-8 text-center text-stone-500">
                Nenhuma oportunidade recomendada no momento.
               </div>
            )}
          </section>
        </div>

        <div className="space-y-8">
          {/* Four Capitals */}
          <section className="bg-stone-50 rounded-3xl p-6 border border-stone-200">
            <h3 className="font-bold text-stone-900 mb-4">Seus Capitais</h3>
            
            {user?.capitals && user.capitals.length > 0 ? (
              <div className="space-y-5">
                {user.capitals.map((userCapital) => {
                  const key = userCapital.capitalType.name as keyof typeof CAPITAL_ICONS;
                  const config = CAPITAL_ICONS[key] || CAPITAL_ICONS.ECONOMIC;
                  const Icon = config.icon;
                  const value = userCapital.currentPoints;

                  return (
                    <div key={userCapital.id}>
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`p-2 rounded-xl ${config.bg} ${config.color}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-sm font-bold capitalize text-stone-700">{config.label}</span>
                            <span className="text-xs font-bold text-stone-500">{value}/100</span>
                          </div>
                          <div className="h-2 bg-stone-200 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${Math.min(value, 100)}%` }}
                              transition={{ duration: 1, ease: "easeOut" }}
                              className={`h-full rounded-full ${config.bg.replace('100', '500')}`} 
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-6 text-stone-500">
                <p className="text-sm">Seu progresso nos capitais será calculado conforme você completa missões e interage com o sistema.</p>
              </div>
            )}
          </section>

          {/* Quick Access */}
          <section>
            <h3 className="font-bold text-stone-900 mb-4">Atalhos</h3>
            <Link to="/app/burocracia" className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-stone-200 hover:border-blue-300 transition-colors group">
              <div className="bg-blue-50 text-blue-600 p-2 rounded-xl group-hover:scale-110 transition-transform">
                <BookOpen className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <span className="block font-bold text-stone-900 text-sm">Descomplicador</span>
                <span className="block text-xs text-stone-500">Guias rápidos</span>
              </div>
              <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-blue-500 transition-colors" />
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
