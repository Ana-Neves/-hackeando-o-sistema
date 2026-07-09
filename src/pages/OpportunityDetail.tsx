import { useParams, useNavigate } from 'react-router-dom';
import { USER_DATA } from '../data/mockData';
import { ArrowLeft, Target, Calendar, MapPin, ExternalLink, Bookmark, ShieldAlert, Heart, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { CapitalsList } from '../components/CapitalsList';
import { useAppContext } from '../context/AppContext';

export function OpportunityDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { globalOpportunities, savedOpportunities, toggleSavedOpportunity } = useAppContext();
  
  const opp = globalOpportunities.find(o => o.id === Number(id));

  if (!opp) return <div className="p-8">Oportunidade não encontrada.</div>;

  const isSaved = savedOpportunities.includes(opp.id);

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-8 space-y-8 pb-24">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-stone-500 hover:text-stone-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Voltar ao Radar
      </button>

      <div className="relative rounded-3xl overflow-hidden h-64 md:h-80 bg-stone-900">
        <img 
          src={opp.image} 
          alt={opp.title} 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/40 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="bg-amber-500 text-stone-900 font-bold px-3 py-1 rounded-full text-xs uppercase tracking-wider">
              {opp.type}
            </span>
            <span className="bg-white/10 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-medium border border-white/20">
              {opp.organization}
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white max-w-2xl leading-tight">
            {opp.title}
          </h1>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          <section className="bg-white rounded-2xl p-6 border border-stone-200">
            <h2 className="text-xl font-bold text-stone-900 mb-4">Sobre a Oportunidade</h2>
            <p className="text-stone-600 leading-relaxed">
              {opp.fullDescription || opp.description}
            </p>
          </section>

          <section className="bg-amber-50 rounded-2xl p-6 border border-amber-100">
            <h2 className="text-xl font-bold text-amber-900 mb-4 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-amber-500" />
              Requisitos
            </h2>
            <ul className="space-y-3">
              {opp.requirements.map((req, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <span className="text-amber-900/80">{req}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
            <h2 className="text-xl font-bold text-emerald-900 mb-4 flex items-center gap-2">
              <Heart className="w-5 h-5 text-emerald-500" />
              Benefícios
            </h2>
            <ul className="space-y-3">
              {opp.benefits.map((ben, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-emerald-900/80">{ben}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="space-y-6">
          <div className="bg-stone-50 rounded-2xl p-6 border border-stone-200 space-y-6">
            <div>
              <div className="text-sm font-bold text-stone-400 uppercase tracking-wider mb-1">Prazo</div>
              <div className="flex items-center gap-2 text-stone-900 font-medium">
                <Calendar className="w-5 h-5 text-amber-500" />
                {opp.deadline}
              </div>
            </div>

            <div>
              <div className="text-sm font-bold text-stone-400 uppercase tracking-wider mb-1">Local</div>
              <div className="flex items-center gap-2 text-stone-900 font-medium">
                <MapPin className="w-5 h-5 text-amber-500" />
                {opp.city}, {opp.state}
              </div>
            </div>
            
            {opp.capitals && (
              <div>
                <div className="text-sm font-bold text-stone-400 uppercase tracking-wider mb-2">Capitais Desenvolvidos</div>
                <CapitalsList capitals={opp.capitals} />
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3">
            <button className="w-full bg-stone-900 hover:bg-stone-800 text-white rounded-xl py-4 font-bold flex items-center justify-center gap-2 transition-colors">
              Inscrever-se <ExternalLink className="w-4 h-4" />
            </button>
            <button 
              onClick={() => toggleSavedOpportunity(opp.id)}
              className={`w-full rounded-xl py-4 font-bold flex items-center justify-center gap-2 transition-colors border-2 ${
                isSaved 
                  ? 'bg-amber-50 border-amber-500 text-amber-700 hover:bg-amber-100' 
                  : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'
              }`}
            >
              <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
              {isSaved ? 'Salvo no seu perfil' : 'Salvar Oportunidade'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
