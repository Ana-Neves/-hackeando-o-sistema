import { useParams, useNavigate } from 'react-router-dom';
import { USER_DATA } from '../data/mockData';
import { ArrowLeft, MapPin, ExternalLink, Bookmark, CheckCircle2, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { CapitalsList } from '../components/CapitalsList';
import { useAppContext } from '../context/AppContext';

export function EmotionalDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { globalEmotional, savedEmotional, toggleSavedEmotional } = useAppContext();
  
  const resource = globalEmotional.find(r => r.id === Number(id));

  if (!resource) return <div className="p-8">Recurso emocional não encontrado.</div>;

  const isSaved = savedEmotional.includes(resource.id);

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-8 space-y-8 pb-24">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-stone-500 hover:text-stone-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Voltar para Meu Equilíbrio
      </button>

      <div className="bg-gradient-to-br from-rose-100 to-orange-50 rounded-3xl p-8 md:p-12 border border-rose-200">
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <span className="bg-rose-500 text-white font-bold px-3 py-1 rounded-full text-xs uppercase tracking-wider">
            {resource.typeOfSupport}
          </span>
          {resource.tags.map(tag => (
            <span key={tag} className="bg-white/50 text-rose-900 font-medium px-3 py-1 rounded-full text-xs border border-rose-200/50">
              {tag}
            </span>
          ))}
        </div>
        <h1 className="text-3xl md:text-5xl font-bold text-stone-900 max-w-2xl leading-tight mb-4">
          {resource.title}
        </h1>
        <p className="text-rose-900/70 font-medium text-lg flex items-center gap-2">
          <MapPin className="w-5 h-5" /> {resource.location}
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          <section className="bg-white rounded-2xl p-6 border border-stone-200">
            <h2 className="text-xl font-bold text-stone-900 mb-4">Sobre o Apoio</h2>
            <p className="text-stone-600 leading-relaxed whitespace-pre-line">
              {resource.fullDescription || resource.description}
            </p>
          </section>

          <div className="grid sm:grid-cols-2 gap-4">
            <section className="bg-rose-50 rounded-2xl p-6 border border-rose-100">
              <h2 className="text-sm font-bold text-rose-900 uppercase tracking-wider mb-2">Público-Alvo</h2>
              <p className="text-rose-800 font-medium">{resource.whoCan || 'Qualquer pessoa precisando de apoio'}</p>
            </section>

            <section className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
              <h2 className="text-sm font-bold text-emerald-900 uppercase tracking-wider mb-2">Acesso</h2>
              <p className="text-emerald-800 font-medium flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> {resource.access || 'Gratuito / Acessível'}
              </p>
            </section>
          </div>
          
          {resource.howToParticipate && (
            <section className="bg-stone-50 rounded-2xl p-6 border border-stone-200">
              <h2 className="text-xl font-bold text-stone-900 mb-4">Como participar / acessar</h2>
              <p className="text-stone-600 leading-relaxed whitespace-pre-line">
                {resource.howToParticipate}
              </p>
            </section>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-stone-50 rounded-2xl p-6 border border-stone-200 space-y-6">
            
            {resource.capitals && (
              <div>
                <div className="text-sm font-bold text-stone-400 uppercase tracking-wider mb-2">Capitais Desenvolvidos</div>
                <CapitalsList capitals={resource.capitals} />
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3">
            {resource.link && (
              <a href={resource.link} target="_blank" rel="noopener noreferrer" className="w-full bg-stone-900 hover:bg-stone-800 text-white rounded-xl py-4 font-bold flex items-center justify-center gap-2 transition-colors">
                Acessar Serviço <ExternalLink className="w-4 h-4" />
              </a>
            )}
            <button 
              onClick={() => toggleSavedEmotional(resource.id)}
              className={`w-full rounded-xl py-4 font-bold flex items-center justify-center gap-2 transition-colors border-2 ${
                isSaved 
                  ? 'bg-rose-50 border-rose-500 text-rose-700 hover:bg-rose-100' 
                  : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'
              }`}
            >
              <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
              {isSaved ? 'Salvo no seu perfil' : 'Salvar para depois'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
