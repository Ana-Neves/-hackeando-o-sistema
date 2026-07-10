import { useState } from 'react';
import { Settings, LogOut, ChevronRight, Bookmark, CircleDollarSign, Lightbulb, Network, Award, Heart as HeartIcon, CheckCircle2, Target } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { useProfile } from '../hooks/useProfile';

export function StudentProfile() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { data: user, isLoading, isError } = useProfile();
  
  const { 
    userProfile: mockProfile, 
    savedOpportunities, 
    savedCulture, 
    savedEmotional,
    globalOpportunities,
    globalCulture,
    globalEmotional
  } = useAppContext();
  
  const [activeTab, setActiveTab] = useState('saved');

  if (isLoading) {
    return <div className="min-h-[50vh] flex items-center justify-center"><div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div></div>;
  }

  if (isError || !user) {
    return <div className="p-8 text-center text-red-500">Erro ao carregar o perfil.</div>;
  }

  const profile = user.profile || mockProfile;

  const savedOpps = globalOpportunities.filter(opp => savedOpportunities.includes(opp.id));
  const savedCultures = globalCulture.filter(event => savedCulture.includes(event.id));
  const savedEmotionals = globalEmotional.filter(res => savedEmotional.includes(res.id));

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-8 space-y-8 pb-24">
      {/* Header Profile */}
      <div className="bg-stone-900 rounded-3xl p-8 flex flex-col md:flex-row items-center md:items-start gap-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
        
        <div className="w-24 h-24 rounded-full bg-emerald-500 flex items-center justify-center text-3xl font-bold text-white shrink-0 relative z-10 border-4 border-stone-800">
          {user.name?.charAt(0) || 'A'}
        </div>
        
        <div className="flex-1 text-center md:text-left relative z-10">
          <h1 className="text-3xl font-bold text-white mb-2">{user.name}</h1>
          <p className="text-stone-400 mb-4">{profile.city}, {profile.state} • {profile.educationLevel || profile.education}</p>
          
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
            {(profile.goals || []).map(goal => (
              <span key={goal} className="bg-stone-800 text-stone-300 px-3 py-1 rounded-full text-xs font-medium">
                {goal}
              </span>
            ))}
          </div>
        </div>

        <button className="absolute top-4 right-4 p-2 text-stone-400 hover:text-white transition-colors z-10">
          <Settings className="w-6 h-6" />
        </button>
      </div>

      <div className="flex gap-4 border-b border-stone-200">
        <button 
          onClick={() => setActiveTab('saved')}
          className={`pb-4 px-2 font-bold transition-colors border-b-2 ${activeTab === 'saved' ? 'border-amber-500 text-stone-900' : 'border-transparent text-stone-400 hover:text-stone-600'}`}
        >
          Meus Salvos
        </button>
        <button 
          onClick={() => setActiveTab('missions')}
          className={`pb-4 px-2 font-bold transition-colors border-b-2 ${activeTab === 'missions' ? 'border-amber-500 text-stone-900' : 'border-transparent text-stone-400 hover:text-stone-600'}`}
        >
          Minhas Missões
        </button>
      </div>

      {activeTab === 'saved' && (
        <div className="space-y-8">
          {savedOpps.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-stone-900 mb-4">Oportunidades</h2>
              <div className="space-y-4">
                {savedOpps.map(opp => (
                  <div key={opp.id} onClick={() => navigate(`/app/radar/${opp.id}`)} className="bg-white border border-stone-200 p-4 rounded-xl flex items-center justify-between hover:border-amber-300 transition-colors cursor-pointer group">
                    <div>
                      <h3 className="font-bold text-stone-900 group-hover:text-amber-700 transition-colors">{opp.title}</h3>
                      <p className="text-sm text-stone-500">{opp.organization}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-stone-300 group-hover:text-amber-500" />
                  </div>
                ))}
              </div>
            </section>
          )}

          {savedCultures.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-stone-900 mb-4">Cultura & Inspiração</h2>
              <div className="space-y-4">
                {savedCultures.map(event => (
                  <div key={event.id} onClick={() => navigate(`/app/cultura/${event.id}`)} className="bg-white border border-stone-200 p-4 rounded-xl flex items-center justify-between hover:border-purple-300 transition-colors cursor-pointer group">
                    <div>
                      <h3 className="font-bold text-stone-900 group-hover:text-purple-700 transition-colors">{event.title}</h3>
                      <p className="text-sm text-stone-500">{event.category}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-stone-300 group-hover:text-purple-500" />
                  </div>
                ))}
              </div>
            </section>
          )}

          {savedEmotionals.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-stone-900 mb-4">Meu Equilíbrio</h2>
              <div className="space-y-4">
                {savedEmotionals.map(res => (
                  <div key={res.id} onClick={() => navigate(`/app/equilibrio/${res.id}`)} className="bg-white border border-stone-200 p-4 rounded-xl flex items-center justify-between hover:border-rose-300 transition-colors cursor-pointer group">
                    <div>
                      <h3 className="font-bold text-stone-900 group-hover:text-rose-700 transition-colors">{res.title}</h3>
                      <p className="text-sm text-stone-500">{res.typeOfSupport}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-stone-300 group-hover:text-rose-500" />
                  </div>
                ))}
              </div>
            </section>
          )}

          {savedOpps.length === 0 && savedCultures.length === 0 && savedEmotionals.length === 0 && (
            <div className="text-center py-12 text-stone-500">
              <Bookmark className="w-12 h-12 text-stone-300 mx-auto mb-4" />
              <p>Você ainda não salvou nenhum conteúdo.</p>
              <p className="text-sm mt-1">Explore a plataforma e salve o que achar interessante!</p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'missions' && (
        <div className="space-y-6">
          {mockProfile.activeMissions.map((mission: any, i: number) => (
             <div key={i} className="bg-stone-50 border border-stone-200 rounded-2xl p-6">
               <div className="flex items-start gap-4 mb-4">
                 <div className="bg-red-100 p-3 rounded-xl">
                   <Target className="w-6 h-6 text-red-600" />
                 </div>
                 <div>
                    <h3 className="font-bold text-lg text-stone-900">{mission.title}</h3>
                    <p className="text-stone-500 text-sm">{mission.type}</p>
                 </div>
               </div>
               <div className="w-full bg-stone-200 rounded-full h-2.5 mb-2">
                  <div className="bg-red-500 h-2.5 rounded-full" style={{ width: `${mission.progress}%` }}></div>
               </div>
               <div className="flex justify-between text-xs font-bold text-stone-400">
                 <span>Progresso</span>
                 <span>{mission.progress}%</span>
               </div>
             </div>
          ))}
        </div>
      )}

      <div className="pt-8 flex justify-center">
        <button 
          onClick={() => {
            logout();
            navigate('/');
          }}
          className="text-stone-400 hover:text-stone-900 font-medium flex items-center gap-2 transition-colors"
        >
          <LogOut className="w-4 h-4" /> Sair da conta
        </button>
      </div>

    </div>
  );
}
