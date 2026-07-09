import { useParams, useNavigate } from 'react-router-dom';
import { USER_DATA } from '../data/mockData';
import { ArrowLeft, MapPin, Calendar, ExternalLink, Bookmark, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { CapitalsList } from '../components/CapitalsList';
import { useAppContext } from '../context/AppContext';

export function CultureDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { globalCulture, savedCulture, toggleSavedCulture } = useAppContext();
  
  const event = globalCulture.find(e => e.id === Number(id));

  if (!event) return <div className="p-8">Recurso cultural não encontrado.</div>;

  const isSaved = savedCulture.includes(event.id);

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-8 space-y-8 pb-24">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-stone-500 hover:text-stone-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Voltar para Cultura
      </button>

      <div className="relative rounded-3xl overflow-hidden h-64 md:h-80 bg-stone-900">
        {event.image && (
          <img 
            src={event.image} 
            alt={event.title} 
            className="w-full h-full object-cover opacity-60"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/40 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="bg-purple-500 text-white font-bold px-3 py-1 rounded-full text-xs uppercase tracking-wider">
              {event.category}
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white max-w-2xl leading-tight">
            {event.title}
          </h1>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          <section className="bg-white rounded-2xl p-6 border border-stone-200">
            <h2 className="text-xl font-bold text-stone-900 mb-4">Sobre este Recurso</h2>
            <p className="text-stone-600 leading-relaxed whitespace-pre-line">
              {event.fullDescription || event.description}
            </p>
          </section>

          <div className="grid sm:grid-cols-2 gap-4">
            <section className="bg-purple-50 rounded-2xl p-6 border border-purple-100">
              <h2 className="text-sm font-bold text-purple-900 uppercase tracking-wider mb-2">Quem pode participar</h2>
              <p className="text-purple-800 font-medium">{event.whoCan || 'Aberto a todos os públicos'}</p>
            </section>

            <section className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
              <h2 className="text-sm font-bold text-emerald-900 uppercase tracking-wider mb-2">Acesso</h2>
              <p className="text-emerald-800 font-medium flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> {event.access || 'Gratuito'}
              </p>
            </section>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-stone-50 rounded-2xl p-6 border border-stone-200 space-y-6">
            <div>
              <div className="text-sm font-bold text-stone-400 uppercase tracking-wider mb-1">Data / Frequência</div>
              <div className="flex items-center gap-2 text-stone-900 font-medium">
                <Calendar className="w-5 h-5 text-purple-500" />
                {event.date}
              </div>
            </div>

            <div>
              <div className="text-sm font-bold text-stone-400 uppercase tracking-wider mb-1">Local</div>
              <div className="flex items-center gap-2 text-stone-900 font-medium">
                <MapPin className="w-5 h-5 text-purple-500" />
                {event.state === 'Online' ? 'Online' : `${event.city}, ${event.state}`}
              </div>
            </div>
            
            {event.capitals && (
              <div>
                <div className="text-sm font-bold text-stone-400 uppercase tracking-wider mb-2">Capitais Desenvolvidos</div>
                <CapitalsList capitals={event.capitals} />
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3">
            {event.link && (
              <a href={event.link} target="_blank" rel="noopener noreferrer" className="w-full bg-stone-900 hover:bg-stone-800 text-white rounded-xl py-4 font-bold flex items-center justify-center gap-2 transition-colors">
                Acessar Recurso <ExternalLink className="w-4 h-4" />
              </a>
            )}
            <button 
              onClick={() => toggleSavedCulture(event.id)}
              className={`w-full rounded-xl py-4 font-bold flex items-center justify-center gap-2 transition-colors border-2 ${
                isSaved 
                  ? 'bg-purple-50 border-purple-500 text-purple-700 hover:bg-purple-100' 
                  : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'
              }`}
            >
              <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
              {isSaved ? 'Salvo no seu perfil' : 'Salvar Recurso'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
