import { USER_DATA } from '../data/mockData';
import { Target, ArrowRight, CircleDollarSign, Lightbulb, Network, Award, Heart, ChevronRight, Bookmark, BookOpen } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useAppContext } from '../context/AppContext';
import { CapitalsList } from '../components/CapitalsList';

const CAPITAL_ICONS = {
  economico: { icon: CircleDollarSign, color: 'text-amber-500', bg: 'bg-amber-100' },
  cultural: { icon: Lightbulb, color: 'text-blue-500', bg: 'bg-blue-100' },
  social: { icon: Network, color: 'text-emerald-500', bg: 'bg-emerald-100' },
  simbolico: { icon: Award, color: 'text-purple-500', bg: 'bg-purple-100' },
  emocional: { icon: Heart, color: 'text-rose-500', bg: 'bg-rose-100' },

};

export function Dashboard() {
  const { userProfile, toggleSavedOpportunity, savedOpportunities, globalOpportunities } = useAppContext();
  const navigate = useNavigate();

  const primaryGoal = userProfile.goals[0] || 'atingir seus objetivos';
  let greetingMessage = `Sua jornada para ${primaryGoal.toLowerCase()} começa aqui.`;
  
  if (userProfile.goals.includes('Conseguir o primeiro emprego') || userProfile.goals.includes('Transição de carreira')) {
    greetingMessage = 'Vamos encontrar oportunidades para o seu próximo passo profissional.';
  } else if (userProfile.education === 'Ensino Médio') {
    greetingMessage = 'Sua jornada rumo à universidade começa aqui.';
  } else if (userProfile.education === 'Faculdade') {
    greetingMessage = 'Sua jornada para crescer na carreira começa aqui.';
  }
  const activeMission = userProfile.activeMissions[0];

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-8 space-y-8">
      {/* Greeting */}
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-stone-900">Olá, {userProfile.name}! 👋</h1>
        <p className="text-stone-500 mt-1">{greetingMessage}</p>
      </header>

      {/* Hero Mission */}
      {activeMission && (
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-amber-50 to-red-50 rounded-3xl p-6 md:p-8 border border-red-100 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Target className="w-48 h-48 text-red-500" />
          </div>
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-red-700 text-xs font-bold mb-4 tracking-wide uppercase">
              Sua Próxima Missão
            </div>
            <h2 className="text-2xl font-bold text-stone-900 max-w-md leading-tight mb-2">
              {activeMission.title}
            </h2>
            <p className="text-stone-600 mb-6 max-w-md">
              Criamos esta missão personalizada com base nos seus interesses e objetivos.
            </p>
            <button 
              onClick={() => navigate(activeMission.id === 101 && userProfile.goals.includes('Entrar na universidade') ? '/app/burocracia/sisu' : '/app/radar')} 
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-bold transition-colors shadow-sm inline-flex items-center gap-2"
            >
              Iniciar Missão
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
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
            <div className="space-y-4">
              {globalOpportunities.slice(0, 2).map((opp) => (
                <div 
                  key={opp.id} 
                  onClick={() => navigate(`/app/radar/${opp.id}`)}
                  className="bg-white border border-stone-200 rounded-2xl p-5 hover:shadow-md transition-shadow group cursor-pointer"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">{opp.type}</span>
                      <h4 className="font-bold text-stone-900 text-lg group-hover:text-amber-600 transition-colors">{opp.title}</h4>
                      <p className="text-sm text-stone-600">{opp.organization}</p>
                      {opp.capitals && (
                        <div className="mt-2">
                          <p className="text-[10px] uppercase font-bold tracking-wider text-stone-400 mb-1">Este conteúdo desenvolve:</p>
                          <CapitalsList capitals={opp.capitals} showName={false} />
                        </div>
                      )}
                    </div>
                    <div className="bg-amber-100 text-amber-800 px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1">
                      {opp.match}% Match
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-sm text-stone-500 font-medium">Prazo: {opp.deadline}</span>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSavedOpportunity(opp.id);
                      }}
                      className={`transition-colors p-2 rounded-lg ${savedOpportunities.includes(opp.id) ? 'text-amber-600 bg-amber-50' : 'text-stone-400 hover:text-amber-500 hover:bg-stone-50'}`}
                    >
                      <Bookmark className={`w-5 h-5 ${savedOpportunities.includes(opp.id) ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-8">
          {/* Four Capitals */}
          <section className="bg-stone-50 rounded-3xl p-6 border border-stone-200">
            <h3 className="font-bold text-stone-900 mb-4">Seus Capitais</h3>
            <div className="space-y-5">
              {(Object.entries(userProfile.capitals) as [keyof typeof CAPITAL_ICONS, number][]).map(([key, value]) => {
                const config = CAPITAL_ICONS[key];
                const Icon = config.icon;
                return (
                  <div key={key}>
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`p-2 rounded-xl ${config.bg} ${config.color}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-bold capitalize text-stone-700">{key}</span>
                          <span className="text-xs font-bold text-stone-500">{value}/100</span>
                        </div>
                        <div className="h-2 bg-stone-200 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${value}%` }}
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
