import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, ExternalLink, BookmarkPlus, BookmarkMinus, Loader2 } from 'lucide-react';
import { CapitalsList } from '../components/CapitalsList';
import { useResource, useSavedResources, useSaveResource, useRemoveSavedResource } from '../hooks/useResources';

export function EmotionalDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const { data: resource, isLoading, isError } = useResource(id as string);
  const { data: savedResources } = useSavedResources();
  const { mutate: saveResource, isPending: isSaving } = useSaveResource();
  const { mutate: removeResource, isPending: isRemoving } = useRemoveSavedResource();

  const isSaved = savedResources?.some((r) => r.id === id) || false;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Loader2 className="w-8 h-8 text-rose-500 animate-spin" />
      </div>
    );
  }

  if (isError || !resource) {
    return <div className="p-8 text-center text-stone-500">Recurso não encontrado.</div>;
  }

  const mappedCapitals = resource.relatedCapitals?.map(rc => rc.capitalType.name) || [];

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-8 space-y-8 pb-24">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-stone-500 hover:text-stone-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Voltar
      </button>

      <div className="bg-gradient-to-r from-rose-50 to-orange-50 rounded-3xl p-8 md:p-12 border border-rose-100 relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <span className="text-xs font-bold text-rose-700 uppercase tracking-wider bg-rose-100 px-3 py-1 rounded-full mb-4 inline-block">
            {resource.category}
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-stone-900 mb-4 leading-tight">{resource.title}</h1>
          <p className="text-stone-600 text-lg md:text-xl leading-relaxed">{resource.description}</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex-1 space-y-8">
          <section className="bg-white p-6 md:p-8 rounded-3xl border border-stone-200 shadow-sm space-y-6">
            <h2 className="text-2xl font-bold text-stone-900">Como funciona</h2>
            <div className="prose prose-stone max-w-none text-stone-600">
              <p className="whitespace-pre-wrap">{resource.fullDescription || resource.description}</p>
            </div>
            
            {resource.howToParticipate && (
              <div className="bg-stone-50 p-6 rounded-2xl border border-stone-100 mt-6">
                <h3 className="font-bold text-stone-900 mb-2">Como participar</h3>
                <p className="text-stone-600 whitespace-pre-wrap">{resource.howToParticipate}</p>
              </div>
            )}
          </section>

          {mappedCapitals.length > 0 && (
            <section className="bg-rose-50 p-6 rounded-2xl border border-rose-100">
              <h3 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 text-lg">❤️</span>
                Capital Emocional
              </h3>
              <CapitalsList capitals={mappedCapitals} showName={true} />
              <p className="text-sm text-stone-500 mt-4">
                Cuidar da saúde mental desenvolve seu Capital Emocional, essencial para manter o foco e a resiliência durante a jornada de estudos.
              </p>
            </section>
          )}
        </div>

        <div className="md:w-80 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-6 sticky top-24">
            <button 
              onClick={() => isSaved ? removeResource(resource.id) : saveResource(resource.id)}
              disabled={isSaving || isRemoving}
              className={`w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-bold transition-all shadow-sm ${
                isSaved 
                  ? 'bg-emerald-100 text-emerald-800' 
                  : 'bg-stone-900 text-white'
              }`}
            >
              {(isSaving || isRemoving) ? <Loader2 className="w-5 h-5 animate-spin" /> : isSaved ? <BookmarkMinus className="w-5 h-5" /> : <BookmarkPlus className="w-5 h-5" />}
              {isSaved ? 'Salvo' : 'Salvar Recurso'}
            </button>

            {resource.link && (
              <a 
                href={resource.link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-bold transition-all shadow-sm bg-rose-600 text-white hover:bg-rose-700"
              >
                <ExternalLink className="w-5 h-5" /> Acessar Recurso
              </a>
            )}

            <div className="pt-6 border-t border-stone-100 space-y-4">
              <div>
                <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">Público-alvo</h3>
                <p className="text-stone-900 font-medium">{resource.whoCan || 'Qualquer pessoa.'}</p>
              </div>
              <div>
                <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">Formato de Acesso</h3>
                <p className="text-stone-900 font-medium flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-rose-500" />
                  {resource.access || (resource.online ? 'Online' : 'Presencial')}
                </p>
              </div>
            </div>

            {resource.tags && resource.tags.length > 0 && (
              <div className="pt-6 border-t border-stone-100">
                <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-3">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {resource.tags.map(tag => (
                    <span key={tag} className="bg-stone-100 text-stone-600 px-3 py-1 rounded-full text-xs font-bold">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
