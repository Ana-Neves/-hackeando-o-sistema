import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Circle, Loader2 } from 'lucide-react';
import { CapitalsList } from '../components/CapitalsList';
import { useGuide, useCompletedGuides, useMarkGuideCompleted } from '../hooks/useGuides';

export function GuideDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const { data: guide, isLoading, isError } = useGuide(id as string);
  const { data: completedGuides } = useCompletedGuides();
  const { mutate: markCompleted, isPending: isMarking } = useMarkGuideCompleted();
  
  const isCompleted = completedGuides?.some((g) => g.id === id) || false;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
      </div>
    );
  }

  if (isError || !guide) {
    return <div className="p-8 text-center text-stone-500">Guia não encontrado.</div>;
  }

  const mappedCapitals = guide.relatedCapitals?.map(rc => rc.capitalType.name) || [];

  return (
    <div className="max-w-3xl mx-auto p-6 md:p-8 space-y-8">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-stone-500 hover:text-stone-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Voltar ao Descomplicador
      </button>

      <div className={`p-8 rounded-3xl ${guide.color ? guide.color.split(' ')[0] : 'bg-stone-50'} bg-opacity-50 border border-current border-opacity-20`}>
        <h1 className="text-4xl font-bold mb-4">{guide.title}</h1>
        <p className="text-lg opacity-90 font-medium mb-6">{guide.description}</p>
        
        {mappedCapitals.length > 0 && (
          <div>
            <h3 className="font-bold text-xs uppercase tracking-wider mb-2 opacity-80">Este conteúdo desenvolve:</h3>
            <CapitalsList capitals={mappedCapitals} showName={true} />
          </div>
        )}
      </div>

      <div className="space-y-8 bg-white p-8 rounded-3xl border border-stone-200 shadow-sm">
        {guide.whatIs && (
          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-4">O que é?</h2>
            <p className="text-stone-600 leading-relaxed text-lg whitespace-pre-wrap">{guide.whatIs}</p>
          </section>
        )}

        {guide.whoCan && (
          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-4">Quem pode participar?</h2>
            <p className="text-stone-600 leading-relaxed text-lg whitespace-pre-wrap">{guide.whoCan}</p>
          </section>
        )}

        {guide.documents && guide.documents.length > 0 && (
          <section className="bg-stone-50 p-6 rounded-2xl border border-stone-200">
            <h2 className="text-xl font-bold text-stone-900 mb-4">Documentos Necessários</h2>
            <ul className="space-y-2">
              {guide.documents.map((doc) => (
                <li key={doc.id} className="flex items-start gap-2 text-stone-700 font-medium">
                  <span className="w-2 h-2 rounded-full bg-blue-500 mt-2 shrink-0" />
                  {doc.text}
                </li>
              ))}
            </ul>
          </section>
        )}

        {guide.steps && guide.steps.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-4">Checklist Passo a Passo</h2>
            <div className="space-y-3">
              {guide.steps.map((step, i) => (
                <div key={step.id} className="flex items-center gap-4 p-4 rounded-xl border border-stone-200 hover:bg-stone-50 transition-colors cursor-pointer">
                  <div className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center font-bold text-stone-500 shrink-0">
                    {i + 1}
                  </div>
                  <span className="text-stone-700 font-medium">{step.text}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="pt-8 border-t border-stone-100">
          <button 
            onClick={() => !isCompleted && markCompleted(guide.id)}
            disabled={isCompleted || isMarking}
            className={`w-full flex items-center justify-center gap-3 py-4 rounded-xl font-bold text-lg transition-all ${
              isCompleted 
                ? 'bg-emerald-100 text-emerald-800 border border-emerald-200 cursor-not-allowed' 
                : 'bg-stone-900 text-white hover:bg-stone-800'
            }`}
          >
            {isMarking ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : isCompleted ? (
              <>
                <CheckCircle2 className="w-6 h-6" /> Concluído
              </>
            ) : (
              <>
                <Circle className="w-6 h-6" /> Marcar como concluído
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
