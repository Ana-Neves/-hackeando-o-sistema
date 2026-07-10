import React, { useState } from 'react';
import { Search, Filter, Bookmark, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { CapitalsList } from '../components/CapitalsList';
import { useRecommendedOpportunities, useSavedOpportunities, useSaveOpportunity, useRemoveSavedOpportunity } from '../hooks/useOpportunities';

export function OpportunityRadar() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('Todos');
  const navigate = useNavigate();
  
  const { data: recommendedOpportunities, isLoading, isError } = useRecommendedOpportunities();
  const { data: savedOpportunitiesData } = useSavedOpportunities();
  
  const saveMutation = useSaveOpportunity();
  const removeMutation = useRemoveSavedOpportunity();

  const savedOpportunityIds = savedOpportunitiesData?.map(opp => opp.id) || [];

  const handleToggleSave = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (savedOpportunityIds.includes(id)) {
      removeMutation.mutate(id);
    } else {
      saveMutation.mutate(id);
    }
  };

  const filters = ['Todos', 'Bolsa de estudo', 'Estágio', 'Curso livre', 'Evento', 'Liderança', 'Tecnologia'];

  const CATEGORY_MAP: Record<string, string> = {
    'Bolsa de estudo': 'SCHOLARSHIP',
    'Estágio': 'INTERNSHIP',
    'Curso livre': 'COURSE',
    'Evento': 'EVENT',
  };

  const normalizedOpportunities = recommendedOpportunities?.map(rec => ({
    id: rec.opportunity.id,
    title: rec.opportunity.title,
    organization: rec.opportunity.provider,
    type: rec.opportunity.category,
    description: rec.opportunity.description,
    deadline: rec.opportunity.deadline ? new Date(rec.opportunity.deadline).toLocaleDateString('pt-BR') : 'Sem prazo',
    match: rec.compatibilityScore,
    capitals: rec.opportunity.relatedCapitals.map(c => c.toLowerCase()), 
    targetInterests: rec.opportunity.targetInterests || [],
  })) || [];

  const filtered = normalizedOpportunities.filter(opp => {
    const matchesSearch = opp.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          opp.organization.toLowerCase().includes(searchTerm.toLowerCase());
    
    let matchesFilter = false;
    if (activeFilter === 'Todos') {
      matchesFilter = true;
    } else if (CATEGORY_MAP[activeFilter]) {
      matchesFilter = opp.type === CATEGORY_MAP[activeFilter];
    } else {
      matchesFilter = opp.targetInterests.includes(activeFilter);
    }

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-8 space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-stone-900">Radar de Oportunidades</h1>
        <p className="text-stone-500 max-w-2xl">
          Descubra bolsas, cursos e programas selecionados para o seu perfil. O sistema já filtrou as melhores opções para você.
        </p>
      </header>

      {/* Search and Filters */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
          <input 
            type="text"
            placeholder="Buscar oportunidades..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-stone-200 rounded-xl py-3 pl-10 pr-4 text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all shadow-sm"
          />
        </div>
        
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-6 px-6 md:mx-0 md:px-0 hide-scrollbar">
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeFilter === filter 
                  ? 'bg-stone-900 text-white' 
                  : 'bg-white border border-stone-200 text-stone-600 hover:bg-stone-50'
              }`}
            >
              {filter}
            </button>
          ))}
          <button className="whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium bg-stone-100 text-stone-600 flex items-center gap-2 border border-transparent">
            <Filter className="w-4 h-4" /> Mais filtros
          </button>
        </div>
      </div>

      {isLoading && (
        <div className="flex justify-center py-12">
          <div className="animate-spin w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full"></div>
        </div>
      )}

      {isError && (
        <div className="text-center py-12 bg-red-50 rounded-2xl border border-red-200">
          <p className="text-red-500">Erro ao carregar oportunidades. Tente novamente mais tarde.</p>
        </div>
      )}

      {!isLoading && !isError && (
        <>
          {/* Results */}
          <div className="grid md:grid-cols-2 gap-4">
            {filtered.map(opp => (
              <div 
                key={opp.id} 
                onClick={() => navigate(`/app/radar/${opp.id}`)}
                className="bg-white border border-stone-200 rounded-2xl p-6 hover:shadow-md transition-all group flex flex-col h-full cursor-pointer"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                    {opp.match}% Match
                  </div>
                  <button 
                    onClick={(e) => handleToggleSave(e, opp.id)}
                    disabled={saveMutation.isPending || removeMutation.isPending}
                    className={`transition-colors ${savedOpportunityIds.includes(opp.id) ? 'text-amber-600' : 'text-stone-300 hover:text-amber-500'} ${(saveMutation.isPending || removeMutation.isPending) ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <Bookmark className={`w-6 h-6 ${savedOpportunityIds.includes(opp.id) ? 'fill-current' : ''}`} />
                  </button>
                </div>
                
                <div className="flex-1">
                  <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">{opp.type}</span>
                  <h3 className="font-bold text-xl text-stone-900 mt-1 mb-2 group-hover:text-amber-600 transition-colors">{opp.title}</h3>
                  <p className="text-stone-500 text-sm font-medium mb-3">{opp.organization}</p>
                  <p className="text-stone-600 text-sm line-clamp-2 mb-4">{opp.description}</p>
                  
                  {opp.capitals && (
                    <div className="mt-2">
                      <p className="text-[10px] uppercase font-bold tracking-wider text-stone-400 mb-1">Este conteúdo desenvolve:</p>
                      <CapitalsList capitals={opp.capitals} showName={false} />
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between">
                  <div className="text-sm">
                    <span className="block text-stone-500 text-xs">Prazo final</span>
                    <span className="font-semibold text-stone-900">{opp.deadline}</span>
                  </div>
                  <button className="text-sm font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Ver detalhes <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          {filtered.length === 0 && (
            <div className="text-center py-12 bg-white rounded-2xl border border-stone-200 block">
              <p className="text-stone-500">Nenhuma oportunidade encontrada com esses filtros.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
