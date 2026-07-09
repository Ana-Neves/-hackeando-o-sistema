import { useParams, useNavigate } from 'react-router-dom';
import { DECODER_GUIDES } from '../data/mockData';
import { ArrowLeft, CheckCircle2, Circle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { CapitalsList } from '../components/CapitalsList';

export function GuideDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { completedGuides, toggleCompletedGuide } = useAppContext();
  
  const guide = DECODER_GUIDES.find(g => g.id === id);
  const isCompleted = completedGuides.includes(guide?.id || '');

  if (!guide) return <div className="p-8">Guia não encontrado.</div>;

  return (
    <div className="max-w-3xl mx-auto p-6 md:p-8 space-y-8">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-stone-500 hover:text-stone-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Voltar ao Descomplicador
      </button>

      <div className={`p-8 rounded-3xl ${guide.color.split(' ')[0]} bg-opacity-50 border border-current border-opacity-20`}>
        <h1 className="text-4xl font-bold mb-4">{guide.title}</h1>
        <p className="text-lg opacity-90 font-medium mb-6">{guide.description}</p>
        
        {guide.capitals && (
          <div>
            <h3 className="font-bold text-xs uppercase tracking-wider mb-2 opacity-80">Este conteúdo desenvolve:</h3>
            <CapitalsList capitals={guide.capitals} showName={true} />
          </div>
        )}
      </div>

      <div className="space-y-8 bg-white p-8 rounded-3xl border border-stone-200 shadow-sm">
        <section>
          <h2 className="text-2xl font-bold text-stone-900 mb-4">O que é?</h2>
          <p className="text-stone-600 leading-relaxed text-lg">{guide.content?.whatIs}</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-stone-900 mb-4">Quem pode participar?</h2>
          <p className="text-stone-600 leading-relaxed text-lg">{guide.content?.whoCan}</p>
        </section>

        <section className="bg-stone-50 p-6 rounded-2xl border border-stone-200">
          <h2 className="text-xl font-bold text-stone-900 mb-4">Documentos Necessários</h2>
          <ul className="space-y-2">
            {(guide.content?.documents || []).map((doc, i) => (
              <li key={i} className="flex items-start gap-2 text-stone-700 font-medium">
                <span className="w-2 h-2 rounded-full bg-blue-500 mt-2 shrink-0" />
                {doc}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-stone-900 mb-4">Checklist Passo a Passo</h2>
          <div className="space-y-3">
            {(guide.content?.steps || []).map((step, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-xl border border-stone-200 hover:bg-stone-50 transition-colors cursor-pointer">
                <div className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center font-bold text-stone-500 shrink-0">
                  {i + 1}
                </div>
                <span className="text-stone-700 font-medium">{step.text}</span>
              </div>
            ))}
          </div>
        </section>

        <div className="pt-8 border-t border-stone-100">
          <button 
            onClick={() => toggleCompletedGuide(guide.id)}
            className={`w-full flex items-center justify-center gap-3 py-4 rounded-xl font-bold text-lg transition-all ${
              isCompleted 
                ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' 
                : 'bg-stone-900 text-white hover:bg-stone-800'
            }`}
          >
            {isCompleted ? (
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
