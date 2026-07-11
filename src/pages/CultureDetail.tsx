import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, ExternalLink, BookmarkPlus, BookmarkMinus, Loader2 } from 'lucide-react';
import { CapitalsList } from '../components/CapitalsList';
import { useResource, useSavedResources, useSaveResource, useRemoveSavedResource } from '../hooks/useResources';

export function CultureDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const { data: event, isLoading, isError } = useResource(id as string);
  const { data: savedResources } = useSavedResources();
  const { mutate: saveResource, isPending: isSaving } = useSaveResource();
  const { mutate: removeResource, isPending: isRemoving } = useRemoveSavedResource();

  const isSaved = savedResources?.some((r) => r.id === id) || false;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
      </div>
    );
  }

  if (isError || !event) {
    return <div className="p-8 text-center text-stone-500">Recurso cultural não encontrado.</div>;
  }

  const mappedCapitals = event.relatedCapitals?.map(rc => rc.capitalType.name) || [];

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-8 space-y-8">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-stone-500 hover:text-stone-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Voltar
      </button>

      <div className="bg-white border border-stone-200 rounded-3xl overflow-hidden shadow-sm">
        <div className="h-64 md:h-96 relative">
          <img 
            src={event.image || 'https://images.unsplash.com/photo-1572945763079-0db7cd7bbbe7?w=500&q=80'} 
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-8 flex justify-between items-end">
            <div>
              <span className="text-xs font-bold text-white uppercase tracking-wider bg-blue-600 px-3 py-1 rounded-full mb-3 inline-block shadow-sm">
                {event.category}
              </span>
              <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight">{event.title}</h1>
            </div>
            <button 
              onClick={() => isSaved ? removeResource(event.id) : saveResource(event.id)}
              disabled={isSaving || isRemoving}
              className={`hidden md:flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all shadow-sm ${
                isSaved 
                  ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200' 
                  : 'bg-white text-stone-900 hover:bg-stone-100'
              }`}
            >
              {(isSaving || isRemoving) ? <Loader2 className="w-5 h-5 animate-spin" /> : isSaved ? <BookmarkMinus className="w-5 h-5" /> : <BookmarkPlus className="w-5 h-5" />}
              {isSaved ? 'Salvo na Bateria' : 'Salvar na Bateria'}
            </button>
          </div>
        </div>

        <div className="p-6 md:p-8 flex flex-col md:flex-row gap-8">
          <div className="flex-1 space-y-8">
            <div className="flex flex-wrap gap-4 text-sm font-bold text-stone-600 bg-stone-50 p-4 rounded-xl border border-stone-100">
              <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-blue-500" /> {event.online ? 'Online' : event.city || event.state || 'Brasil'}</span>
              {(event.startDate || event.endDate) && <span className="flex items-center gap-2"><Calendar className="w-4 h-4 text-blue-500" /> {new Date(event.startDate || event.endDate || '').toLocaleDateString('pt-BR')}</span>}
            </div>

            <section>
              <h2 className="text-2xl font-bold text-stone-900 mb-4">Sobre esta oportunidade cultural</h2>
              <p className="text-stone-600 leading-relaxed text-lg whitespace-pre-wrap">{event.fullDescription || event.description}</p>
            </section>

            {mappedCapitals.length > 0 && (
              <section className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                <h3 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-lg">💡</span>
                  O que você desenvolve aqui
                </h3>
                <CapitalsList capitals={mappedCapitals} showName={true} />
                <p className="text-sm text-stone-500 mt-4">
                  Participar de eventos culturais aumenta seu repertório para redações do ENEM e melhora seu traquejo social em entrevistas.
                </p>
              </section>
            )}
          </div>

          <div className="md:w-80 space-y-6">
            <div className="bg-stone-50 p-6 rounded-2xl border border-stone-200 space-y-6">
              <div>
                <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">Quem pode participar</h3>
                <p className="text-stone-900 font-medium">{event.whoCan || 'Qualquer pessoa.'}</p>
              </div>
              <div>
                <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">Formato de Acesso</h3>
                <p className="text-stone-900 font-medium flex items-center gap-2">
                  {event.access || (event.online ? 'Online' : 'Presencial')}
                </p>
              </div>
              
              <button 
                onClick={() => isSaved ? removeResource(event.id) : saveResource(event.id)}
                disabled={isSaving || isRemoving}
                className={`w-full md:hidden flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold transition-all shadow-sm ${
                  isSaved 
                    ? 'bg-emerald-100 text-emerald-800' 
                    : 'bg-stone-900 text-white'
                }`}
              >
                {(isSaving || isRemoving) ? <Loader2 className="w-5 h-5 animate-spin" /> : isSaved ? <BookmarkMinus className="w-5 h-5" /> : <BookmarkPlus className="w-5 h-5" />}
                {isSaved ? 'Salvo' : 'Salvar'}
              </button>

              {event.link && (
                <a 
                  href={event.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-bold transition-all shadow-sm bg-blue-600 text-white hover:bg-blue-700"
                >
                  <ExternalLink className="w-5 h-5" /> Acessar Recurso
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
