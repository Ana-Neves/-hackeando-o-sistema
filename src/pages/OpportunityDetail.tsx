import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Target, Calendar, MapPin, ExternalLink, Bookmark, ShieldAlert, CheckCircle2, Globe } from 'lucide-react';
import { CapitalsList } from '../components/CapitalsList';
import { useOpportunity, useSavedOpportunities, useSaveOpportunity, useRemoveSavedOpportunity } from '../hooks/useOpportunities';

export function OpportunityDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const { data: opp, isLoading, isError } = useOpportunity(id || '');
  const { data: savedOpportunitiesData } = useSavedOpportunities();
  const saveMutation = useSaveOpportunity();
  const removeMutation = useRemoveSavedOpportunity();

  const savedOpportunityIds = savedOpportunitiesData?.map(o => o.id) || [];
  const isSaved = opp ? savedOpportunityIds.includes(opp.id) : false;

  const handleToggleSave = () => {
    if (!opp) return;
    if (isSaved) {
      removeMutation.mutate(opp.id);
    } else {
      saveMutation.mutate(opp.id);
    }
  };

  if (isLoading) return <div className="p-8 text-center text-stone-500">Carregando detalhes...</div>;
  if (isError || !opp) return <div className="p-8 text-center text-red-500">Oportunidade não encontrada.</div>;

  const getPlaceholderImage = (category: string) => {
    switch(category) {
      case 'SCHOLARSHIP': return 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1000&auto=format&fit=crop';
      case 'INTERNSHIP': return 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop';
      case 'COURSE': return 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop';
      default: return 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1000&auto=format&fit=crop';
    }
  };

  const deadlineFormatted = opp.deadline 
    ? new Date(opp.deadline).toLocaleDateString('pt-BR') 
    : 'Sem prazo determinado';

  const capitals = opp.relatedCapitals?.map(c => c.toLowerCase()) || [];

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
          src={getPlaceholderImage(opp.category)} 
          alt={opp.title} 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/40 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="bg-amber-500 text-stone-900 font-bold px-3 py-1 rounded-full text-xs uppercase tracking-wider">
              {opp.category}
            </span>
            <span className="bg-white/10 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-medium border border-white/20">
              {opp.provider}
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
            <p className="text-stone-600 leading-relaxed whitespace-pre-line">
              {opp.fullDescription || opp.description}
            </p>
          </section>

          {opp.requirements && opp.requirements.length > 0 && (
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
          )}

          {opp.targetInterests && opp.targetInterests.length > 0 && (
            <section className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
              <h2 className="text-xl font-bold text-emerald-900 mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-emerald-500" />
                Áreas de Interesse
              </h2>
              <ul className="space-y-3">
                {opp.targetInterests.map((interest, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-emerald-900/80">{interest}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-stone-50 rounded-2xl p-6 border border-stone-200 space-y-6">
            <div>
              <div className="text-sm font-bold text-stone-400 uppercase tracking-wider mb-1">Prazo</div>
              <div className="flex items-center gap-2 text-stone-900 font-medium">
                <Calendar className="w-5 h-5 text-amber-500" />
                {deadlineFormatted}
              </div>
            </div>

            <div>
              <div className="text-sm font-bold text-stone-400 uppercase tracking-wider mb-1">Local</div>
              <div className="flex items-center gap-2 text-stone-900 font-medium">
                {opp.isRemote ? (
                  <>
                    <Globe className="w-5 h-5 text-amber-500" />
                    100% Remoto
                  </>
                ) : (
                  <>
                    <MapPin className="w-5 h-5 text-amber-500" />
                    {opp.city}, {opp.state}
                  </>
                )}
              </div>
            </div>
            
            {capitals.length > 0 && (
              <div>
                <div className="text-sm font-bold text-stone-400 uppercase tracking-wider mb-2">Capitais Desenvolvidos</div>
                <CapitalsList capitals={capitals} />
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3">
            {opp.externalUrl && (
              <button onClick={() => window.open(opp.externalUrl, '_blank')} className="w-full bg-stone-900 hover:bg-stone-800 text-white rounded-xl py-4 font-bold flex items-center justify-center gap-2 transition-colors">
                Inscrever-se <ExternalLink className="w-4 h-4" />
              </button>
            )}
            <button 
              onClick={handleToggleSave}
              disabled={saveMutation.isPending || removeMutation.isPending}
              className={`w-full rounded-xl py-4 font-bold flex items-center justify-center gap-2 transition-colors border-2 ${
                isSaved 
                  ? 'bg-amber-50 border-amber-500 text-amber-700 hover:bg-amber-100' 
                  : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'
              } ${(saveMutation.isPending || removeMutation.isPending) ? 'opacity-50 cursor-not-allowed' : ''}`}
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
