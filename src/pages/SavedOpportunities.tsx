import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bookmark, ChevronRight, ArrowLeft } from 'lucide-react';
import { CapitalsList } from '../components/CapitalsList';
import { useSavedOpportunities, useRemoveSavedOpportunity } from '../hooks/useOpportunities';

export function SavedOpportunities() {
  const navigate = useNavigate();
  const { data: savedOpportunities, isLoading, isError } = useSavedOpportunities();
  const removeMutation = useRemoveSavedOpportunity();

  const handleRemoveSave = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    removeMutation.mutate(id);
  };

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-8 space-y-8 pb-24">
      <header>
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-stone-500 hover:text-stone-900 transition-colors mb-4"
        >
          <ArrowLeft className="w-4 h-4" /> Voltar
        </button>
        <h1 className="text-3xl font-bold tracking-tight text-stone-900">Oportunidades Salvas</h1>
        <p className="text-stone-500 mt-1">Acompanhe as oportunidades que você favoritou para não perder os prazos.</p>
      </header>

      {isLoading ? (
        <div className="flex justify-center p-12">
          <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : isError ? (
        <div className="bg-red-50 text-red-700 p-6 rounded-2xl text-center">
          Erro ao carregar as oportunidades salvas.
        </div>
      ) : !savedOpportunities || savedOpportunities.length === 0 ? (
        <div className="bg-stone-50 border border-stone-200 p-12 rounded-3xl flex flex-col items-center justify-center text-center">
          <Bookmark className="w-12 h-12 text-stone-300 mb-4" />
          <h2 className="text-xl font-bold text-stone-900 mb-2">Você ainda não salvou nada</h2>
          <p className="text-stone-500 max-w-md">
            Explore o Radar de Oportunidades e clique no ícone de salvar para guardar as vagas, bolsas e eventos do seu interesse aqui.
          </p>
          <button 
            onClick={() => navigate('/app/radar')}
            className="mt-6 bg-amber-500 hover:bg-amber-600 text-stone-900 px-6 py-3 rounded-xl font-bold transition-colors"
          >
            Ir para o Radar
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {savedOpportunities.map(opp => (
            <div 
              key={opp.id} 
              onClick={() => navigate(`/app/radar/${opp.id}`)}
              className="bg-white border border-stone-200 rounded-2xl p-6 hover:shadow-md transition-all group flex flex-col h-full cursor-pointer"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="bg-amber-50 text-amber-800 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 border border-amber-200">
                  Salvo
                </div>
                <button 
                  onClick={(e) => handleRemoveSave(e, opp.id)}
                  disabled={removeMutation.isPending}
                  title="Remover dos favoritos"
                  className={`transition-colors text-amber-600 hover:text-red-500 ${removeMutation.isPending ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <Bookmark className="w-6 h-6 fill-current" />
                </button>
              </div>
              
              <div className="flex-1">
                <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">{opp.category}</span>
                <h3 className="font-bold text-xl text-stone-900 mt-1 mb-2 group-hover:text-amber-600 transition-colors">{opp.title}</h3>
                <p className="text-stone-500 text-sm font-medium mb-3">{opp.provider}</p>
                <p className="text-stone-600 text-sm line-clamp-2 mb-4">{opp.description}</p>
                
                {opp.relatedCapitals && opp.relatedCapitals.length > 0 && (
                  <div className="mt-2">
                    <p className="text-[10px] uppercase font-bold tracking-wider text-stone-400 mb-1">Este conteúdo desenvolve:</p>
                    <CapitalsList capitals={opp.relatedCapitals} showName={false} />
                  </div>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between">
                <div className="text-sm">
                  <span className="block text-stone-500 text-xs">Prazo final</span>
                  <span className="font-semibold text-stone-900">{opp.deadline ? new Date(opp.deadline).toLocaleDateString('pt-BR') : 'Sem prazo'}</span>
                </div>
                <button className="text-sm font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Ver detalhes <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
